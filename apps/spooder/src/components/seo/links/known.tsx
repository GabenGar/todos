import { isNullish } from "@repo/core/utils";
import { DescriptionList, DescriptionSection } from "@repo/ui/description-list";
import { Details } from "@repo/ui/details";
import { OneOrManyItems } from "@repo/ui/lists";
import { useTranslation } from "#hooks";
import type { IKnownRundown } from "#lib/seo/links";
import { SEOLink } from "./link";

interface IProps {
  links: IKnownRundown;
}

export function KnownLinks( { links }: IProps ) {
  const { t } = useTranslation();
  const { stylesheet } = links;
  const totalCount = stylesheet?.length ?? 0;

  return (
    <Details summary={ totalCount } isSummaryPreformatted>
      <DescriptionList>
        { ! isNullish( stylesheet ) && (
          <DescriptionSection
            dKey={ t( ( t ) => t.seo[ "links-overview" ].stylesheet ) }
            dValue={
              <OneOrManyItems
                isOrdered
                summary={ totalCount }
                isSummaryPreformatted
                item={ stylesheet }
                itemElement={ ( link ) => <SEOLink link={ link } /> }
              />
            }
          />
        ) }
      </DescriptionList>
    </Details>
  );
}
