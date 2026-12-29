import { isEmptyArray } from "@repo/core/arrays";
import { isEmptyObject } from "@repo/core/objects";
import type { IMaybe } from "@repo/core/types";
import {
  collectAttributes,
  type IElementAttributeMapping,
  selectLinkElements,
} from "#lib/dom";
import { collectKnownLink, isKnownLinkElement } from "./known";
import type { IKnownRundown, ILinksMeta } from "./types";

export function collectLinks(): IMaybe< ILinksMeta > {
  const links = selectLinkElements();

  if ( links.length === 0 ) {
    return;
  }

  const known: IKnownRundown = {};
  const unknown: IElementAttributeMapping[] = [];
  const invalid: IElementAttributeMapping[] = [];

  for ( const element of links ) {
    const mapping = collectAttributes( element );

    if ( ! mapping ) {
      continue;
    }

    // assume `<link>` without "rel" is invalid
    if ( element.relList.length === 0 ) {
      invalid.push( mapping );
      continue;
    }

    if ( isKnownLinkElement( element ) ) {
      collectKnownLink( element, mapping, known );
      continue;
    }

    unknown.push( mapping );
  }

  const result: ILinksMeta = {};

  if ( ! isEmptyObject( known ) ) {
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
