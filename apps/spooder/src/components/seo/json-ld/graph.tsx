import { toJSONPretty } from "@repo/core/json";
import { DescriptionList, DescriptionSection } from "@repo/ui/description-list";
import { Details } from "@repo/ui/details";
import { OneOrManyItems } from "@repo/ui/lists";
import { useTranslation } from "#hooks";
import {
  type IKnownJSONLD,
  type IValidJSONLD,
  isGraphJSONLDItem,
  isKnownJSONLD,
} from "#lib/seo/json-ld";
import { KnownJSONLDOverview } from "./known";

interface IProps {
  graph: unknown[];
}

export function JSONLDGraph( { graph }: IProps ) {
  const { t } = useTranslation();
  const known: IKnownJSONLD[] = [];
  const unknown: IValidJSONLD[] = [];
  const invalid: unknown[] = [];

  for ( const item of graph ) {

    if ( ! isGraphJSONLDItem( item ) ) {
      invalid.push( item );
      continue;
    }

    // @ts-expect-error @TODO rewrite with graphs in mind
    if ( ! isKnownJSONLD( item )) {
      // @ts-expect-error @TODO rewrite with graphs in mind
      unknown.push( item );
      continue;
    }

    known.push( item );
  }

  return (
    <DescriptionList>
      { known.length === 0 ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) => t.seo[ "json-ld-overview" ][ "graph-items" ].known,
          ) }
          dValue={
            <Details summary={ known.length } isSummaryPreformatted>
              <OneOrManyItems
                item={ known }
                itemElement={ ( jsonLD ) => (
                  <KnownJSONLDOverview jsonLD={ jsonLD } />
                ) }
              />
            </Details>
          }
        />
      ) }

      { unknown.length === 0 ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) => t.seo[ "json-ld-overview" ][ "graph-items" ].unknown,
          ) }
          dValue={
            <Details summary={ unknown.length } isSummaryPreformatted>
              <OneOrManyItems
                item={ unknown }
                itemElement={ ( item ) => toJSONPretty( item ) }
                isItemPreformatted
              />
            </Details>
          }
        />
      ) }

      { invalid.length === 0 ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) => t.seo[ "json-ld-overview" ][ "graph-items" ].invalid,
          ) }
          dValue={
            <Details summary={ invalid.length } isSummaryPreformatted>
              <OneOrManyItems
                item={ invalid }
                itemElement={ ( item ) => String( item ) }
                isItemPreformatted
              />
            </Details>
          }
        />
      ) }
    </DescriptionList>
  );
}
