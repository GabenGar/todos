import { isEmptyArray } from "@repo/core/arrays";
import { isEmptyObject } from "@repo/core/objects";
import type { IElementType, IMaybe } from "@repo/core/types";
import {
  collectAttributes,
  type IElementAttributeMapping,
  selectLinkElements,
} from "#lib/dom";
import type { ILinks } from "../types";

const knownRels = new Set( [ "stylesheet" ] as const );

type IKnownRel = IElementType< typeof knownRels >;

export function collectLinks(): IMaybe< ILinks > {
  const links = selectLinkElements();

  if ( links.length === 0 ) {
    return;
  }

  const known: IElementAttributeMapping[] = [];
  const unknown: IElementAttributeMapping[] = [];
  const invalid: IElementAttributeMapping[] = [];

  for ( const element of links ) {
    const mapping = collectAttributes( element );

    if ( ! mapping ) {
      continue;
    }

    // assume `<link>` with "rel" is invalid
    if ( element.relList.length === 0 ) {
      invalid.push( mapping );
      continue;
    }

    // for now assume more than one "rel" attribute
    // is unknown
    if ( element.relList.length !== 1 ) {
      unknown.push( mapping );
      continue;
    }

    if ( isKnownRel( element.rel ) ) {
      known.push( mapping );
      continue;
    }

    unknown.push( mapping );
  }

  const result: ILinks = {};

  if ( ! isEmptyArray( known ) ) {
    result.known = known;
  }

  if ( ! isEmptyArray( unknown ) ) {
    result.unknown = unknown;
  }

  if ( ! isEmptyArray( invalid ) ) {
    result.invalid = invalid;
  }

  return isEmptyObject( result ) ? undefined : result;
}

function isKnownRel( input: unknown ): input is IKnownRel {
  return knownRels.has( input as IKnownRel );
}
