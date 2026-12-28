import { OneOrManyItems } from "@repo/ui/lists";
import type { IElementAttributeMapping } from "#lib/dom";
import { SEOLink } from "./link";

interface IProps {
  links: IElementAttributeMapping[];
}

export function KnownLinks( { links }: IProps ) {
  return (
    <OneOrManyItems
      isOrdered
      summary={ links.length }
      isSummaryPreformatted
      item={ links }
      itemElement={ ( link ) => <SEOLink link={ link } /> }
    />
  );
}
