import { DescriptionList, DescriptionSection } from "@repo/ui/description-list";
import { useTranslation } from "#hooks";
import type { IBlogPostingJSONLD } from "#lib/seo/json-ld/types";

interface IProps {
  jsonLD: IBlogPostingJSONLD;
}

export function BlogPostingJSONLD( { jsonLD }: IProps ) {
  const { t } = useTranslation();
  const {
    name,
    description,
    headline,
    abstract,
    image,
    wordCount,
    keywords,
    inLanguage,
    isFamilyFriendly,
    author,
    creator,
    publisher,
    copyrightHolder,
    copyrightYear,
    datePublished,
    dateCreated,
    dateModified,
    mainEntityOfPage,
    url,
  } = jsonLD;

  return (
    <>
      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ]
              .name,
        ) }
        dValue={ name }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ]
              .description,
        ) }
        dValue={ description }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ]
              .headline,
        ) }
        dValue={ headline }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ]
              .abstract,
        ) }
        dValue={ abstract }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ]
              .image,
        ) }
        dValue={ image }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "word-count"
            ],
        ) }
        dValue={ wordCount }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ]
              .keywords,
        ) }
        dValue={ keywords }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "in-language"
            ],
        ) }
        dValue={ inLanguage }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "is-family-friendly"
            ],
        ) }
        dValue={ isFamilyFriendly }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      { ! author ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
                "author"
              ],
          ) }
          dValue={ <Author author={ author } /> }
          isKeyPreformatted
        />
      ) }

      { ! creator ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
                "creator"
              ],
          ) }
          dValue={ <Creator creator={ creator } /> }
          isKeyPreformatted
        />
      ) }

      { ! publisher ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
                "publisher"
              ],
          ) }
          dValue={ <Publisher publisher={ publisher } /> }
          isKeyPreformatted
        />
      ) }

      { ! copyrightHolder ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
                "copyright-holder"
              ],
          ) }
          dValue={ <CopyrightHolder copyrightHolder={ copyrightHolder } /> }
          isKeyPreformatted
        />
      ) }

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "copyright-year"
            ],
        ) }
        dValue={ copyrightYear }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "date-published"
            ],
        ) }
        dValue={ datePublished }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "date-created"
            ],
        ) }
        dValue={ dateCreated }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "date-modified"
            ],
        ) }
        dValue={ dateModified }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      { ! mainEntityOfPage ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
                "main-entity-of-page"
              ],
          ) }
          dValue={ <MainEntityOfPage mainEntityOfPage={ mainEntityOfPage } /> }
          isKeyPreformatted
        />
      ) }

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "url"
            ],
        ) }
        dValue={ url }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />
    </>
  );
}

interface IAuthorProps {
  author: Required< IProps[ "jsonLD" ] >[ "author" ];
}

function Author( { author }: IAuthorProps ) {
  const { t } = useTranslation();
  const { "@type": type, name, url } = author;

  return (
    <DescriptionList isNested>
      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "author-type"
            ],
        ) }
        dValue={ type }
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "author-name"
            ],
        ) }
        dValue={ name }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "author-url"
            ],
        ) }
        dValue={ url }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />
    </DescriptionList>
  );
}

interface ICreatorProps {
  creator: Required< IProps[ "jsonLD" ] >[ "creator" ];
}

function Creator( { creator }: ICreatorProps ) {
  const { t } = useTranslation();
  const { "@type": type, name, url } = creator;

  return (
    <DescriptionList isNested>
      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "creator-type"
            ],
        ) }
        dValue={ type }
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "creator-name"
            ],
        ) }
        dValue={ name }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "creator-url"
            ],
        ) }
        dValue={ url }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />
    </DescriptionList>
  );
}

interface IPublisherProps {
  publisher: Required< IProps[ "jsonLD" ] >[ "publisher" ];
}

function Publisher( { publisher }: IPublisherProps ) {
  const { t } = useTranslation();
  const { "@type": type, name, url, logo } = publisher;

  return (
    <DescriptionList isNested>
      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "publisher-type"
            ],
        ) }
        dValue={ type }
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "publisher-name"
            ],
        ) }
        dValue={ name }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />

      { ! logo ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
                "publisher-logo"
              ],
          ) }
          dValue={
            <DescriptionList isNested>
              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ][
                      "blog-posting"
                    ][ "publisher-logo-type" ],
                ) }
                dValue={ logo[ "@type" ] }
                isKeyPreformatted
                isValuePreformatted
              />

              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ][
                      "blog-posting"
                    ][ "publisher-logo-url" ],
                ) }
                dValue={ logo.url }
                isKeyPreformatted
                isValuePreformatted
                isOptional
              />
            </DescriptionList>
          }
          isKeyPreformatted
        />
      ) }

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "publisher-url"
            ],
        ) }
        dValue={ url }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />
    </DescriptionList>
  );
}

interface ICopyrightHolderProps {
  copyrightHolder: Required< IProps[ "jsonLD" ] >[ "copyrightHolder" ];
}

function CopyrightHolder( { copyrightHolder }: ICopyrightHolderProps ) {
  const { t } = useTranslation();
  const { "@type": type, name } = copyrightHolder;

  return (
    <DescriptionList isNested>
      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "copyright-holder-type"
            ],
        ) }
        dValue={ type }
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "copyright-holder-name"
            ],
        ) }
        dValue={ name }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />
    </DescriptionList>
  );
}

interface IMainEntityOfPageProps {
  mainEntityOfPage: Required< IProps[ "jsonLD" ] >[ "mainEntityOfPage" ];
}

function MainEntityOfPage( { mainEntityOfPage }: IMainEntityOfPageProps ) {
  const { t } = useTranslation();
  const { "@type": type, "@id": id } = mainEntityOfPage;

  return (
    <DescriptionList isNested>
      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "main-entity-of-page-type"
            ],
        ) }
        dValue={ type }
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "blog-posting" ][
              "main-entity-of-page-id"
            ],
        ) }
        dValue={ id }
        isKeyPreformatted
        isValuePreformatted
        isOptional
      />
    </DescriptionList>
  );
}
