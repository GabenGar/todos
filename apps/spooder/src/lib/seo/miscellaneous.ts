import { addValueToObject } from "@repo/core/objects";
import type { IElementType } from "@repo/core/types";
import { SpooderError } from "#lib/errors";
import type { IMiscellaneousMeta } from "./types";

export const miscellaneousMetaNames = new Set( [
  "title",
  "fediverse:creator",
  "bubbles:fediverse",
  "revisit-after",
] as const );

type IMiscellaneousMetaName = IElementType< typeof miscellaneousMetaNames >;

export function isMiscellaneousElement( element: HTMLMetaElement ): boolean {
  const name = element.getAttribute( "name" ) ?? undefined;

  return isKnownMiscellaneousMetaName( name );
}

function isKnownMiscellaneousMetaName(
  input: unknown,
): input is IMiscellaneousMetaName {
  return miscellaneousMetaNames.has( input as IMiscellaneousMetaName );
}

export function collectMiscellaneousElement(
  miscellaneous: IMiscellaneousMeta,
  element: HTMLMetaElement,
): void {
  const name = element.getAttribute( "name" ) ?? undefined;
  const content = element.getAttribute( "content" ) ?? undefined;

  if ( ! isKnownMiscellaneousMetaName( name ) ) {
    return;
  }

  switch ( name ) {
    case "title": {
      addValueToObject( miscellaneous, "title", content );

      break;
    }

    case "fediverse:creator": {
      addValueToObject( miscellaneous, "fediverseCreator", content );

      break;
    }

    case "bubbles:fediverse": {
      addValueToObject( miscellaneous, "bubblesFediverse", content );

      break;
    }

    case "revisit-after": {
      addValueToObject( miscellaneous, "revisitAfter", content );

      break;
    }

    default: {
      throw new SpooderError(
        `Unknown miscellaneous meta name "${ name satisfies never }".`,
      );
    }
  }
}
