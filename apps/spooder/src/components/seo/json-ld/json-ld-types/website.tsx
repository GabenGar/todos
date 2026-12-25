import { DescriptionList, DescriptionSection } from "@repo/ui/description-list";
import { OneOrManyItems } from "@repo/ui/lists";
import { useTranslation } from "#hooks";
import type { IWebSiteJSONLD } from "#lib/seo/json-ld/types";

interface IWebsiteProps {
  jsonLD: IWebSiteJSONLD;
}

export function WebsiteJSONLD( { jsonLD }: IWebsiteProps ) {
  const { t } = useTranslation();
  const {
    potentialAction,
    name,
    publisher,
    url,
    alternateName,
    description,
    inLanguage,
    author,
  } = jsonLD;

  return (
    <>
      <DescriptionSection
        dKey={ t(
          ( t ) => t.seo[ "json-ld-overview" ][ "type-overview" ].website.url,
        ) }
        dValue={ url }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) => t.seo[ "json-ld-overview" ][ "type-overview" ].website.name,
        ) }
        dValue={ name }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      { ! alternateName ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].website[
                "alternate-name"
              ],
          ) }
          dValue={
            <OneOrManyItems
              isOrdered
              summary={
                ! Array.isArray( alternateName )
                  ? undefined
                  : alternateName.length
              }
              isSummaryPreformatted
              item={ alternateName }
              itemElement={ ( alternateName ) => alternateName }
              isItemPreformatted
            />
          }
          isKeyPreformatted
        />
      ) }

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ].website.description,
        ) }
        dValue={ description }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      { ! inLanguage ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].website[
                "in-language"
              ],
          ) }
          dValue={
            <OneOrManyItems
              isOrdered
              summary={
                ! Array.isArray( inLanguage ) ? undefined : inLanguage.length
              }
              isSummaryPreformatted
              item={ inLanguage }
              itemElement={ ( inLanguage ) => inLanguage }
              isItemPreformatted
            />
          }
          isKeyPreformatted
        />
      ) }

      { ! author ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].website.author,
          ) }
          dValue={
            <DescriptionList isNested>
              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ].website[
                      "author-id"
                    ],
                ) }
                dValue={ author[ "@id" ] }
                isOptional
                isKeyPreformatted
                isValuePreformatted
              />
            </DescriptionList>
          }
          isKeyPreformatted
        />
      ) }

      { ! publisher ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].website.publisher,
          ) }
          dValue={
            <DescriptionList isNested>
              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ].website[
                      "publisher-overview"
                    ].id,
                ) }
                dValue={ publisher[ "@id" ] }
                isOptional
                isKeyPreformatted
                isValuePreformatted
              />
            </DescriptionList>
          }
          isKeyPreformatted
        />
      ) }

      { ! potentialAction ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].website[
                "potential-action"
              ],
          ) }
          dValue={
            <DescriptionList isNested>
              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ].website[
                      "potential-action-overview"
                    ].type,
                ) }
                dValue={ potentialAction[ "@type" ] }
                isKeyPreformatted
                isValuePreformatted
              />

              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ].website[
                      "potential-action-overview"
                    ][ "query-input" ],
                ) }
                dValue={ potentialAction[ "query-input" ] }
                isOptional
                isKeyPreformatted
                isValuePreformatted
              />

              { ! potentialAction.target ? undefined : (
                <DescriptionSection
                  dKey={ t(
                    ( t ) =>
                      t.seo[ "json-ld-overview" ][ "type-overview" ].website[
                        "potential-action-overview"
                      ].target,
                  ) }
                  dValue={
                    <DescriptionList isNested>
                      <DescriptionSection
                        dKey={ t(
                          ( t ) =>
                            t.seo[ "json-ld-overview" ][ "type-overview" ]
                              .website[ "potential-action-overview" ][
                              "target-overview"
                            ].type,
                        ) }
                        dValue={ potentialAction.target[ "@type" ] }
                        isOptional
                        isKeyPreformatted
                        isValuePreformatted
                      />

                      <DescriptionSection
                        dKey={ t(
                          ( t ) =>
                            t.seo[ "json-ld-overview" ][ "type-overview" ]
                              .website[ "potential-action-overview" ][
                              "target-overview"
                            ][ "url-template" ],
                        ) }
                        dValue={ potentialAction.target.urlTemplate }
                        isOptional
                        isKeyPreformatted
                        isValuePreformatted
                      />
                    </DescriptionList>
                  }
                  isKeyPreformatted
                  isValuePreformatted
                />
              ) }
            </DescriptionList>
          }
          isKeyPreformatted
          isValuePreformatted
        />
      ) }
    </>
  );
}
