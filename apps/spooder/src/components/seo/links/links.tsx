import { DescriptionSection } from "@repo/ui/description-list";
import { Details } from "@repo/ui/details";
import { OneOrManyItems } from "@repo/ui/lists";
import { useTranslation } from "#hooks";
import type { ISEO } from "#lib/seo";
import { KnownLinks } from "./known";
import { SEOLink } from "./link";

interface IProps {
  links: Required< ISEO >[ "links" ];
}

export function SEOLinks( { links }: IProps ) {
  const { t } = useTranslation();
  const { known, unknown, invalid } = links;
  const totalCount =
    ( (known?.stylesheet?.length ?? 0) ) +
    ( unknown?.length ?? 0 ) +
    ( invalid?.length ?? 0 );

  return (
    <Details summary={ totalCount } isSummaryPreformatted>
      { ! known ? undefined : (
        <DescriptionSection
          dKey={ t( ( t ) => t.seo[ "links-overview" ].known ) }
          dValue={ <KnownLinks links={ known } /> }
          isKeyPreformatted
        />
      ) }

      { ! unknown ? undefined : (
        <DescriptionSection
          dKey={ t( ( t ) => t.seo[ "links-overview" ].unknown ) }
          dValue={
            <OneOrManyItems
              isOrdered
              summary={ unknown.length }
              isSummaryPreformatted
              item={ unknown }
              itemElement={ ( link ) => <SEOLink link={ link } /> }
            />
          }
          isKeyPreformatted
        />
      ) }

      { ! invalid ? undefined : (
        <DescriptionSection
          dKey={ t( ( t ) => t.seo[ "links-overview" ].invalid ) }
          dValue={
            <OneOrManyItems
              isOrdered
              summary={ invalid.length }
              isSummaryPreformatted
              item={ invalid }
              itemElement={ ( link ) => <SEOLink link={ link } /> }
            />
          }
          isKeyPreformatted
        />
      ) }
    </Details>
  );
}
