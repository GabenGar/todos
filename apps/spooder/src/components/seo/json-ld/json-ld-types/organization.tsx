import { DescriptionList, DescriptionSection } from "@repo/ui/description-list";
import { Details } from "@repo/ui/details";
import { Preformatted } from "@repo/ui/formatting";
import { OneOrManyItems } from "@repo/ui/lists";
import { useTranslation } from "#hooks";
import type { IOrganizationJSONLD } from "#lib/seo/json-ld/types";

interface IOrganizationProps {
  jsonLD: IOrganizationJSONLD;
}

export function OrganizationJSONLD( { jsonLD }: IOrganizationProps ) {
  const { t } = useTranslation();
  const {
    name,
    alternateName,
    url,
    logo,
    description,
    sameAs,
    address,
    contactPoint,
    founder,
    foundingDate,
    legalName,
    slogan,
  } = jsonLD;

  return (
    <>
      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ].organization.name,
        ) }
        dValue={ name }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
              "alternate-name"
            ],
        ) }
        dValue={ alternateName }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
              "legal-name"
            ],
        ) }
        dValue={ legalName }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ].organization.url,
        ) }
        dValue={ url }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ].organization.slogan,
        ) }
        dValue={ slogan }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ].organization
              .description,
        ) }
        dValue={ description }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      { ! logo ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].organization.logo,
          ) }
          dValue={ typeof logo === "string" ? logo : <Logo logo={ logo } /> }
          isKeyPreformatted
        />
      ) }

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
              "same-as"
            ],
        ) }
        dValue={
          <Details summary={ sameAs?.length }>
            <OneOrManyItems
              item={ sameAs }
              itemElement={ ( url ) => <Preformatted>{ url }</Preformatted> }
            />
          </Details>
        }
        isOptional
        isKeyPreformatted
      />

      { ! address ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].organization
                .address,
          ) }
          dValue={ <Address address={ address } /> }
          isKeyPreformatted
        />
      ) }

      { ! contactPoint ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                "contact-point"
              ],
          ) }
          dValue={ <ContactPoint contactPoint={ contactPoint } /> }
          isKeyPreformatted
        />
      ) }

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
              "founding-date"
            ],
        ) }
        dValue={ foundingDate }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      { ! founder ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].organization
                .founder,
          ) }
          dValue={ <Founder founder={ founder } /> }
          isKeyPreformatted
        />
      ) }
    </>
  );
}

interface ILogoProps {
  logo: Exclude< IOrganizationJSONLD[ "logo" ], undefined | string >;
}

function Logo( { logo }: ILogoProps ) {
  const { t } = useTranslation();
  const {
    "@id": id,
    "@type": type,
    caption,
    contentUrl,
    height,
    url,
    width,
  } = logo;
  return (
    <Details
      summary={
        url
          ? url
          : t(
              ( t ) =>
                t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                  "logo-overview"
                ].unknown,
            )
      }
      isSummaryPreformatted
    >
      <DescriptionList>
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                "logo-overview"
              ].id,
          ) }
          dValue={ id }
          isKeyPreformatted
          isValuePreformatted
          isOptional
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                "logo-overview"
              ].type,
          ) }
          dValue={ type }
          isKeyPreformatted
          isValuePreformatted
          isOptional
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                "logo-overview"
              ][ "content-url" ],
          ) }
          dValue={ contentUrl }
          isKeyPreformatted
          isValuePreformatted
          isOptional
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                "logo-overview"
              ].caption,
          ) }
          dValue={ caption }
          isKeyPreformatted
          isValuePreformatted
          isOptional
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                "logo-overview"
              ].width,
          ) }
          dValue={ width }
          isKeyPreformatted
          isValuePreformatted
          isOptional
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                "logo-overview"
              ].height,
          ) }
          dValue={ height }
          isKeyPreformatted
          isValuePreformatted
          isOptional
        />
      </DescriptionList>
    </Details>
  );
}

interface IAddressProps {
  address: Exclude< IOrganizationJSONLD[ "address" ], undefined >;
}

function Address( { address }: IAddressProps ) {
  const { t } = useTranslation();
  const {
    "@type": type,
    addressCountry,
    addressLocality,
    postalCode,
    streetAddress,
  } = address;

  return (
    <Details summary={ type } isSummaryPreformatted>
      <DescriptionList>
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                "address-overview"
              ][ "address-country" ],
          ) }
          dValue={ addressCountry }
          isKeyPreformatted
          isValuePreformatted
          isOptional
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                "address-overview"
              ][ "address-locality" ],
          ) }
          dValue={ addressLocality }
          isKeyPreformatted
          isValuePreformatted
          isOptional
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                "address-overview"
              ][ "postal-code" ],
          ) }
          dValue={ postalCode }
          isKeyPreformatted
          isValuePreformatted
          isOptional
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                "address-overview"
              ][ "street-address" ],
          ) }
          dValue={ streetAddress }
          isKeyPreformatted
          isValuePreformatted
          isOptional
        />
      </DescriptionList>
    </Details>
  );
}

interface IContactPointProps {
  contactPoint: Exclude< IOrganizationJSONLD[ "contactPoint" ], undefined >;
}

function ContactPoint( { contactPoint }: IContactPointProps ) {
  const { t } = useTranslation();

  return (
    <Details summary={ contactPoint.length } isSummaryPreformatted>
      <OneOrManyItems
        isOrdered
        item={ contactPoint }
        itemElement={ ( contactPoint ) => {
          const {
            "@type": type,
            availableLanguage,
            contactType,
            email,
            url,
          } = contactPoint;

          return (
            <DescriptionList>
              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                      "contact-point-overview"
                    ].type,
                ) }
                dValue={ type }
                isKeyPreformatted
                isValuePreformatted
              />

              { ! availableLanguage ? undefined : (
                <DescriptionSection
                  dKey={ t(
                    ( t ) =>
                      t.seo[ "json-ld-overview" ][ "type-overview" ]
                        .organization[ "contact-point-overview" ][
                        "available-language"
                      ],
                  ) }
                  dValue={
                    <Details
                      summary={ availableLanguage.length }
                      isSummaryPreformatted
                    >
                      <OneOrManyItems
                        item={ availableLanguage }
                        itemElement={ ( language ) => language }
                        isItemPreformatted
                      />
                    </Details>
                  }
                  isKeyPreformatted
                />
              ) }

              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                      "contact-point-overview"
                    ][ "contact-type" ],
                ) }
                dValue={ contactType }
                isKeyPreformatted
                isValuePreformatted
                isOptional
              />

              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                      "contact-point-overview"
                    ].email,
                ) }
                dValue={ email }
                isKeyPreformatted
                isValuePreformatted
                isOptional
              />

              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                      "contact-point-overview"
                    ].url,
                ) }
                dValue={ url }
                isKeyPreformatted
                isValuePreformatted
                isOptional
              />
            </DescriptionList>
          );
        } }
      />
    </Details>
  );
}

interface IFounderProps {
  founder: Exclude< IOrganizationJSONLD[ "founder" ], undefined >;
}

function Founder( { founder }: IFounderProps ) {
  const { t } = useTranslation();

  return (
    <Details summary={ founder.length } isSummaryPreformatted>
      <OneOrManyItems
        isOrdered
        item={ founder }
        itemElement={ ( founder ) => {
          const { "@type": type, name, jobTitle, url, sameAs } = founder;

          return (
            <DescriptionList>
              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                      "founder-overview"
                    ].type,
                ) }
                dValue={ type }
                isOptional
                isKeyPreformatted
                isValuePreformatted
              />

              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                      "founder-overview"
                    ].name,
                ) }
                dValue={ name }
                isOptional
                isKeyPreformatted
                isValuePreformatted
              />

              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                      "founder-overview"
                    ][ "job-title" ],
                ) }
                dValue={ jobTitle }
                isOptional
                isKeyPreformatted
                isValuePreformatted
              />

              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ].organization[
                      "founder-overview"
                    ].url,
                ) }
                dValue={ url }
                isOptional
                isKeyPreformatted
                isValuePreformatted
              />

              { ! sameAs ? undefined : (
                <DescriptionSection
                  dKey={ t(
                    ( t ) =>
                      t.seo[ "json-ld-overview" ][ "type-overview" ]
                        .organization[ "founder-overview" ][ "same-as" ],
                  ) }
                  dValue={
                    <Details summary={ sameAs.length } isSummaryPreformatted>
                      <OneOrManyItems
                        isOrdered
                        item={ sameAs }
                        itemElement={ ( entry ) => entry }
                        isItemPreformatted
                      />
                    </Details>
                  }
                  isKeyPreformatted
                />
              ) }
            </DescriptionList>
          );
        } }
      />
    </Details>
  );
}
