import type { IMaybe } from "@repo/core/types";
import {
  collectAttributes,
  type IElementAttributeMapping,
  selectLinkElements,
} from "#lib/dom";

export function collectLinks(): IMaybe< IElementAttributeMapping[] > {
  const links = selectLinkElements();

  if ( links.length === 0 ) {
    return;
  }

  const mappings: IElementAttributeMapping[] = [];

  for ( const element of links ) {
    const mapping = collectAttributes( element );

    if ( ! mapping ) {
      continue;
    }

    mappings.push( mapping );
  }

  return mappings;
}