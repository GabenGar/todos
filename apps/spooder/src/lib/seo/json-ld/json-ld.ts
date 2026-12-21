import { isObject } from "@repo/ui/objects";
import type { IMaybe } from "@repo/ui/types";
import { parseKnownJSONLD } from "./parse";
import {
  type IGraphJSONLD,
  type IJSONLD,
  type IJSONLDMeta,
  type IKnownJSONLD,
  type IValidJSONLD,
  isKnownJSONLDType,
} from "./types";

export function collectJSONLD(): IMaybe< IJSONLDMeta > {
  const elements = document.querySelectorAll< HTMLScriptElement >(
    `script[type="application/ld+json"]`,
  );
  const items: IJSONLD[] = [];
  const unknownItems: IValidJSONLD[] = [];
  const invalidItems: string[] = [];

  for ( const element of elements ) {
    const content = element.textContent.trim();

    let parsedContent: unknown;
    try {
      parsedContent = JSON.parse( content );
    } catch ( _error ) {
      invalidItems.push( content );
      continue;
    }

    if ( Array.isArray( parsedContent ) ) {
      for ( const item of parsedContent ) {
        if ( ! isValidJSONLD( item ) ) {
          invalidItems.push( content );
          continue;
        }

        if ( ! isKnownJSONLD( item ) ) {
          unknownItems.push( item );
          continue;
        }

        const jsonLD = parseKnownJSONLD( item );

        items.push( jsonLD );
      }

      continue;
    }

    if ( ! isValidJSONLD( parsedContent ) ) {
      invalidItems.push( content );
      continue;
    }

    if ( ! isKnownJSONLD( parsedContent ) ) {
      unknownItems.push( parsedContent );
      continue;
    }

    const jsonLD = parseKnownJSONLD( parsedContent );

    items.push( jsonLD );
  }

  const result: IJSONLDMeta = {};

  if ( items.length !== 0 ) {
    if ( items.length === 1 ) {
      result.items = items[ 0 ];
    } else {
      result.items = items;
    }
  }

  if ( unknownItems.length !== 0 ) {
    if ( unknownItems.length === 1 ) {
      result.unknownItems = unknownItems[ 0 ];
    } else {
      result.unknownItems = unknownItems;
    }
  }

  if ( invalidItems.length !== 0 ) {
    if ( invalidItems.length === 1 ) {
      result.invalidItems = invalidItems[ 0 ];
    } else {
      result.invalidItems = invalidItems;
    }
  }

  return Object.keys( result ).length === 0 ? undefined : result;
}

export function isValidJSONLD( input: unknown ): input is IValidJSONLD {
  return (
    isObject( input ) &&
    ! Array.isArray( input ) &&
    "@context" in input &&
    typeof input[ "@context" ] === "string"
  );
}

export function isKnownJSONLD( input: IValidJSONLD ): input is IKnownJSONLD {
  return isKnownJSONLDType( input[ "@type" ] ) || isGraphJSONLD( input );
}

export function isGraphJSONLD( input: IValidJSONLD ): input is IGraphJSONLD {
  return Array.isArray( input[ "@graph" ] );
}
