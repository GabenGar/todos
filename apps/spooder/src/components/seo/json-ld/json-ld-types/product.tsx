import type { IRequiredSome } from "@repo/core/types";
import { DescriptionList, DescriptionSection } from "@repo/ui/description-list";
import { Details } from "@repo/ui/details";
import { useTranslation } from "#hooks";
import type { IProductJSONLD } from "#lib/seo/json-ld/types";

interface IProps {
  jsonLD: IProductJSONLD;
}

export function ProductJSONLD( { jsonLD }: IProps ) {
  const { t } = useTranslation();
  const { name, description, sku, offers, image, aggregateRating, brand } =
    jsonLD;

  return (
    <>
      <DescriptionSection
        dKey={ t(
          ( t ) => t.seo[ "json-ld-overview" ][ "type-overview" ].product.name,
        ) }
        dValue={ name }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ].product.description,
        ) }
        dValue={ description }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) => t.seo[ "json-ld-overview" ][ "type-overview" ].product.sku,
        ) }
        dValue={ sku }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      { ! offers ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].product.offers,
          ) }
          dValue={ <Offers offers={ offers } /> }
          isKeyPreformatted
        />
      ) }

      <DescriptionSection
        dKey={ t(
          ( t ) => t.seo[ "json-ld-overview" ][ "type-overview" ].product.image,
        ) }
        dValue={ image }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      { ! aggregateRating ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].product[
                "aggregate-rating"
              ],
          ) }
          dValue={ <AggregateRating aggregateRating={ aggregateRating } /> }
        />
      ) }

      { ! brand ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].product.brand,
          ) }
          dValue={
            <DescriptionList isNested>
              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ].product[
                      "brand-type"
                    ],
                ) }
                dValue={ brand[ "@type" ] }
                isOptional
                isKeyPreformatted
                isValuePreformatted
              />

              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ].product[
                      "brand-name"
                    ],
                ) }
                dValue={ brand.name }
                isOptional
                isKeyPreformatted
                isValuePreformatted
              />
            </DescriptionList>
          }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />
      ) }
    </>
  );
}

interface IOffersProps {
  offers: IRequiredSome< IProductJSONLD, "offers" >[ "offers" ];
}

function Offers( { offers }: IOffersProps ) {
  const { t } = useTranslation();
  const { "@type": type, availability, price, priceCurrency, url } = offers;

  return (
    <Details summary={ type }>
      <DescriptionList>
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].product[
                "offers-availability"
              ],
          ) }
          dValue={ availability }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].product[
                "offers-price"
              ],
          ) }
          dValue={ price }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].product[
                "offers-price-currency"
              ],
          ) }
          dValue={ priceCurrency }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].product[
                "offers-url"
              ],
          ) }
          dValue={ url }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />
      </DescriptionList>
    </Details>
  );
}

interface IAggregateRatingProps {
  aggregateRating: IRequiredSome< IProductJSONLD, "aggregateRating" >[
    "aggregateRating"
  ];
}

function AggregateRating( { aggregateRating }: IAggregateRatingProps ) {
  const { t } = useTranslation();
  const {
    "@type": type,
    reviewCount,
    ratingValue,
    bestRating,
    worstRating,
  } = aggregateRating;

  return (
    <Details summary={ type }>
      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ].product[
              "aggregate-rating-review-count"
            ],
        ) }
        dValue={ reviewCount }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />
      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ].product[
              "aggregate-rating-rating-value"
            ],
        ) }
        dValue={ ratingValue }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />
      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ].product[
              "aggregate-rating-best-rating"
            ],
        ) }
        dValue={ bestRating }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />
      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ].product[
              "aggregate-rating-worst-rating"
            ],
        ) }
        dValue={ worstRating }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />
    </Details>
  );
}
