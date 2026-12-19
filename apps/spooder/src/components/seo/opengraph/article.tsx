import { DescriptionList, DescriptionSection } from "@repo/ui/description-list";
import { Details } from "@repo/ui/details";
import { Preformatted } from "@repo/ui/formatting";
import { OneOrManyItems } from "@repo/ui/lists";
import { useTranslation } from "#hooks";
import type { IOpenGraphArticle } from "#lib/seo";

interface IProps {
  article: IOpenGraphArticle;
}

export function OpenGraphArticle( { article }: IProps ) {
  const { t } = useTranslation();
  const {
    section,
    author,
    publishedTime,
    modifiedTime,
    expirationTime,
    tags,
    publisher,
  } = article;

  return (
    <DescriptionList>
      <DescriptionSection
        dKey={ t(
          ( t ) => t.seo[ "opengraph-overview" ][ "article-overview" ].section,
        ) }
        dValue={ section }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "opengraph-overview" ][ "article-overview" ][
              "published-time"
            ],
        ) }
        dValue={ publishedTime }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "opengraph-overview" ][ "article-overview" ][
              "modified-time"
            ],
        ) }
        dValue={ modifiedTime }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "opengraph-overview" ][ "article-overview" ][
              "expiration-time"
            ],
        ) }
        dValue={ expirationTime }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      <DescriptionSection
        dKey={ t(
          ( t ) => t.seo[ "opengraph-overview" ][ "article-overview" ].author,
        ) }
        dValue={ author }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "opengraph-overview" ][ "article-overview" ].publisher,
        ) }
        dValue={ publisher }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      { ! tags ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) => t.seo[ "opengraph-overview" ][ "article-overview" ].tags,
          ) }
          dValue={
            <Details summary={ tags.length } isSummaryPreformatted>
              <OneOrManyItems
                item={ tags }
                itemElement={ ( tag ) => <Preformatted>{ tag }</Preformatted> }
              />
            </Details>
          }
          isKeyPreformatted
        />
      ) }
    </DescriptionList>
  );
}
