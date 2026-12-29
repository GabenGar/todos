import { addValueToObject } from "@repo/core/objects";
import type { IElementAttributeMapping } from "#lib/dom";
import { SpooderError } from "#lib/errors";
import {
  type IKnownLinkElement,
  type IKnownLinkRel,
  type IKnownRundown,
  knownLinkRels,
} from "./types";

export function collectKnownLink(
  element: IKnownLinkElement,
  mapping: IElementAttributeMapping,
  known: IKnownRundown,
): void {
  const rel = element.rel;

  switch ( rel ) {
    case "stylesheet": {
      addValueToObject( known, "stylesheet", mapping, true );
      break;
    }

    default: {
      throw new SpooderError( `Unknown link rel "${ rel satisfies never }".` );
    }
  }
}

export function isKnownLinkElement(
  input: HTMLLinkElement,
): input is IKnownLinkElement {
  return input.relList.length === 1 && isKnownRel( input.rel );
}

function isKnownRel( input: unknown ): input is IKnownLinkRel {
  return knownLinkRels.has( input as IKnownLinkRel );
}
