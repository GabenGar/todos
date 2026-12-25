import { DescriptionList, DescriptionSection } from "@repo/ui/description-list";
import { OneOrManyItems } from "@repo/ui/lists";
import { useTranslation } from "#hooks";
import type { IMiscellaneousMeta } from "#lib/seo";

interface IProps {
  miscellaneous: IMiscellaneousMeta;
}

export function MiscellaneousOverview( { miscellaneous }: IProps ) {
  const { t } = useTranslation();
  const { title, fediverseCreator, bubblesFediverse, revisitAfter } =
    miscellaneous;

  return (
    <DescriptionList>
      { ! title ? undefined : (
        <DescriptionSection
          dKey={ t( ( t ) => t.seo[ "miscellaneous-overview" ].title ) }
          dValue={
            <OneOrManyItems
              isOrdered
              summary={ Array.isArray( title ) ? title.length : 1 }
              isSummaryPreformatted
              item={ title }
              itemElement={ ( title ) => title }
              isItemPreformatted
            />
          }
          isKeyPreformatted
        />
      ) }

      { ! fediverseCreator ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) => t.seo[ "miscellaneous-overview" ][ "fediverse-creator" ],
          ) }
          dValue={
            <OneOrManyItems
              isOrdered
              summary={
                Array.isArray( fediverseCreator ) ? fediverseCreator.length : 1
              }
              isSummaryPreformatted
              item={ fediverseCreator }
              itemElement={ ( fediverseCreator ) => fediverseCreator }
              isItemPreformatted
            />
          }
          isKeyPreformatted
        />
      ) }

      { ! bubblesFediverse ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) => t.seo[ "miscellaneous-overview" ][ "bubbles-fediverse" ],
          ) }
          dValue={
            <OneOrManyItems
              isOrdered
              summary={
                Array.isArray( bubblesFediverse ) ? bubblesFediverse.length : 1
              }
              isSummaryPreformatted
              item={ bubblesFediverse }
              itemElement={ ( bubblesFediverse ) => bubblesFediverse }
              isItemPreformatted
            />
          }
          isKeyPreformatted
        />
      ) }

      { ! revisitAfter ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) => t.seo[ "miscellaneous-overview" ][ "revisit-after" ],
          ) }
          dValue={
            <OneOrManyItems
              isOrdered
              summary={
                Array.isArray( revisitAfter ) ? revisitAfter.length : 1
              }
              isSummaryPreformatted
              item={ revisitAfter }
              itemElement={ ( revisitAfter ) => revisitAfter }
              isItemPreformatted
            />
          }
          isKeyPreformatted
        />
      ) }
    </DescriptionList>
  );
}
