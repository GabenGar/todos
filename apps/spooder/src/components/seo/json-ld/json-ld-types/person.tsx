import { DescriptionSection } from "@repo/ui/description-list";
import { useTranslation } from "#hooks";
import type { IPersonJSONLD } from "#lib/seo/json-ld/types";
import { OneOrManyItems } from "@repo/ui/lists";

interface IProps {
  jsonLD: IPersonJSONLD;
}

export function PersonJSONLD( { jsonLD }: IProps ) {
  const { t } = useTranslation();
  const {
    name,
    image,
    description,
    jobTitle,
    gender,
    nationality,
    birthDate,
    url,
    sameAs,
  } = jsonLD;
  return (
    <>
      <DescriptionSection
        dKey={ t(
          ( t ) => t.seo[ "json-ld-overview" ][ "type-overview" ].person.name,
        ) }
        dValue={ name }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) => t.seo[ "json-ld-overview" ][ "type-overview" ].person.image,
        ) }
        dValue={ image }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ].person.description,
        ) }
        dValue={ description }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ].person[
              "job-title"
            ],
        ) }
        dValue={ jobTitle }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) => t.seo[ "json-ld-overview" ][ "type-overview" ].person.gender,
        ) }
        dValue={ gender }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ].person.nationality,
        ) }
        dValue={ nationality }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ].person[
              "birth-date"
            ],
        ) }
        dValue={ birthDate }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      { ! sameAs ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].person[
                "same-as"
              ],
          ) }
          dValue={
            <OneOrManyItems
              isOrdered
              summary={ sameAs.length }
              isSummaryPreformatted
              item={ sameAs }
              itemElement={ ( sameAs ) => sameAs }
              isItemPreformatted
            />
          }
          isKeyPreformatted
        />
      ) }

      <DescriptionSection
        dKey={ t(
          ( t ) => t.seo[ "json-ld-overview" ][ "type-overview" ].person.url,
        ) }
        dValue={ url }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />
    </>
  );
}
