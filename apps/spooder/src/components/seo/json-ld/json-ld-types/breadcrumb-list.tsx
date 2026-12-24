import { DescriptionList, DescriptionSection } from "@repo/ui/description-list";
import { OneOrManyItems } from "@repo/ui/lists";
import { useTranslation } from "#hooks";
import type { IBreadcrumbListJSONLD } from "#lib/seo/json-ld/types";

interface IProps {
  jsonLD: IBreadcrumbListJSONLD;
}

export function BreadcrumbListJSONLD( { jsonLD }: IProps ) {
  const { t } = useTranslation();
  const { itemListElement } = jsonLD;

  return ! itemListElement ? undefined : (
    <DescriptionSection
      dKey={ t(
        ( t ) =>
          t.seo[ "json-ld-overview" ][ "type-overview" ][ "breadcrumb-list" ][
            "item-list-element"
          ],
      ) }
      dValue={
        <OneOrManyItems
          isOrdered
          item={ itemListElement }
          itemElement={ ( itemElement ) => {
            const { "@type": type, item, name, position } = itemElement;

            return (
              <DescriptionList>
                <DescriptionSection
                  dKey={ t(
                    ( t ) =>
                      t.seo[ "json-ld-overview" ][ "type-overview" ][
                        "breadcrumb-list"
                      ][ "item-list-element-type" ],
                  ) }
                  dValue={ type }
                />

                <DescriptionSection
                  dKey={ t(
                    ( t ) =>
                      t.seo[ "json-ld-overview" ][ "type-overview" ][
                        "breadcrumb-list"
                      ][ "item-list-element-name" ],
                  ) }
                  dValue={ name }
                />

                <DescriptionSection
                  dKey={ t(
                    ( t ) =>
                      t.seo[ "json-ld-overview" ][ "type-overview" ][
                        "breadcrumb-list"
                      ][ "item-list-element-position" ],
                  ) }
                  dValue={ position }
                />

                <DescriptionSection
                  dKey={ t(
                    ( t ) =>
                      t.seo[ "json-ld-overview" ][ "type-overview" ][
                        "breadcrumb-list"
                      ][ "item-list-element-item" ],
                  ) }
                  dValue={ item }
                />
              </DescriptionList>
            );
          } }
        />
      }
    />
  );
}
