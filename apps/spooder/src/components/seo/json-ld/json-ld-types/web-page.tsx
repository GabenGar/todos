import { DescriptionList, DescriptionSection } from "@repo/ui/description-list";
import { Details } from "@repo/ui/details";
import { Preformatted } from "@repo/ui/formatting";
import { OneOrManyItems } from "@repo/ui/lists";
import type { IElementType, IRequiredSome } from "@repo/ui/types";
import { useTranslation } from "#hooks";
import type { IWebPageJSONLD } from "#lib/seo/json-ld/types";

interface IProps {
  jsonLD: IWebPageJSONLD;
}

export function WebPageJSONLD( { jsonLD }: IProps ) {
  const { t } = useTranslation();
  const {
    mainEntity,
    url,
    name,
    description,
    about,
    inLanguage,
    breadcrumb,
    isPartOf,
    potentialAction,
    publisher,
    video,
    author,
    image,
  } = jsonLD;

  return (
    <>
      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ].url,
        ) }
        dValue={ url }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ].name,
        ) }
        dValue={ name }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ]
              .description,
        ) }
        dValue={ description }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ].image,
        ) }
        dValue={ image }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      { ! about ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ]
                .about,
          ) }
          dValue={ about[ "@id" ] }
          isKeyPreformatted
          isValuePreformatted
        />
      ) }

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
              "in-language"
            ],
        ) }
        dValue={ inLanguage }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      { ! isPartOf ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "is-part-of"
              ],
          ) }
          dValue={ isPartOf[ "@id" ] }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />
      ) }

      { ! potentialAction ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "potential-action"
              ],
          ) }
          dValue={
            <Details
              summary={ potentialAction[ "@type" ] }
              isSummaryPreformatted
            >
              <DescriptionList>
                <DescriptionSection
                  dKey={ t(
                    ( t ) =>
                      t.seo[ "json-ld-overview" ][ "type-overview" ][
                        "web-page"
                      ][ "potential-action-target" ],
                  ) }
                  dValue={ potentialAction.target }
                  isKeyPreformatted
                  isValuePreformatted
                />
              </DescriptionList>
            </Details>
          }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />
      ) }

      { ! breadcrumb ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ]
                .breadcrumb,
          ) }
          dValue={ <Breadcrumb breadcrumb={ breadcrumb } /> }
          isKeyPreformatted
        />
      ) }

      { ! author ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ]
                .author,
          ) }
          dValue={
            <DescriptionList isNested>
              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ][
                      "web-page"
                    ][ "author-id" ],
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
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ]
                .publisher,
          ) }
          dValue={ <Publisher publisher={ publisher } /> }
          isKeyPreformatted
        />
      ) }

      { ! video ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ]
                .video,
          ) }
          dValue={ <Video video={ video } /> }
          isKeyPreformatted
        />
      ) }

      { ! mainEntity ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "main-entity"
              ],
          ) }
          dValue={ <MainEntity mainEntity={ mainEntity } /> }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />
      ) }
    </>
  );
}

interface IBreadcrumbProps {
  breadcrumb: Exclude< IWebPageJSONLD[ "breadcrumb" ], undefined >;
}

function Breadcrumb( { breadcrumb }: IBreadcrumbProps ) {
  const { t } = useTranslation();
  const { "@type": type, "@id": id, itemListElement } = breadcrumb;

  return (
    <Details summary={ type } isSummaryPreformatted>
      <DescriptionList>
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "breadcrumb-overview"
              ].id,
          ) }
          dValue={ id }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        { ! itemListElement ? undefined : (
          <DescriptionSection
            dKey={ t(
              ( t ) =>
                t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                  "breadcrumb-overview"
                ][ "item-list-element" ],
            ) }
            dValue={
              <DescriptionList isNested>
                <DescriptionSection
                  dKey={ t(
                    ( t ) =>
                      t.seo[ "json-ld-overview" ][ "type-overview" ][
                        "web-page"
                      ][ "breadcrumb-overview" ][ "item-list-element-type" ],
                  ) }
                  dValue={ itemListElement[ "@type" ] }
                  isOptional
                  isKeyPreformatted
                  isValuePreformatted
                />

                <DescriptionSection
                  dKey={ t(
                    ( t ) =>
                      t.seo[ "json-ld-overview" ][ "type-overview" ][
                        "web-page"
                      ][ "breadcrumb-overview" ][
                        "item-list-element-position"
                      ],
                  ) }
                  dValue={ itemListElement.position }
                  isOptional
                  isKeyPreformatted
                  isValuePreformatted
                />

                <DescriptionSection
                  dKey={ t(
                    ( t ) =>
                      t.seo[ "json-ld-overview" ][ "type-overview" ][
                        "web-page"
                      ][ "breadcrumb-overview" ][ "item-list-element-name" ],
                  ) }
                  dValue={ itemListElement.name }
                  isOptional
                  isKeyPreformatted
                  isValuePreformatted
                />
              </DescriptionList>
            }
            isKeyPreformatted
          />
        ) }
      </DescriptionList>
    </Details>
  );
}

interface IMainEntityProps {
  mainEntity: Exclude< IWebPageJSONLD[ "mainEntity" ], undefined >;
}

function MainEntity( { mainEntity }: IMainEntityProps ) {
  const { t } = useTranslation();
  const {
    "@type": type,
    author,
    comment: comments,
    commentCount,
    datePublished,
    identifier,
    image: images,
    interactionStatistic,
    text: body,
    thumbnailUrl,
    url,
  } = mainEntity;

  return (
    <DescriptionList isNested>
      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
              "main-entity-overview"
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
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
              "main-entity-overview"
            ].identifier,
        ) }
        dValue={ identifier }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
              "main-entity-overview"
            ].body,
        ) }
        dValue={ body }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
              "main-entity-overview"
            ][ "thumbnail-url" ],
        ) }
        dValue={ thumbnailUrl }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      { ! images ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "main-entity-overview"
              ].images,
          ) }
          dValue={
            <OneOrManyItems
              item={ images }
              itemElement={ ( image ) => (
                <Preformatted>{ image }</Preformatted>
              ) }
            />
          }
          isKeyPreformatted
        />
      ) }

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
              "main-entity-overview"
            ][ "date-published" ],
        ) }
        dValue={ datePublished }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      { ! author ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "main-entity-overview"
              ][ "author" ],
          ) }
          dValue={
            <Details summary={ <Preformatted>{ author.name }</Preformatted> }>
              <DescriptionList>
                <DescriptionSection
                  dKey={ t(
                    ( t ) =>
                      t.seo[ "json-ld-overview" ][ "type-overview" ][
                        "web-page"
                      ][ "main-entity-overview" ][ "author-type" ],
                  ) }
                  dValue={ author[ "@type" ] }
                  isOptional
                  isKeyPreformatted
                  isValuePreformatted
                />

                <DescriptionSection
                  dKey={ t(
                    ( t ) =>
                      t.seo[ "json-ld-overview" ][ "type-overview" ][
                        "web-page"
                      ][ "main-entity-overview" ][ "author-alternate-name" ],
                  ) }
                  dValue={ author.alternateName }
                  isOptional
                  isKeyPreformatted
                  isValuePreformatted
                />

                <DescriptionSection
                  dKey={ t(
                    ( t ) =>
                      t.seo[ "json-ld-overview" ][ "type-overview" ][
                        "web-page"
                      ][ "main-entity-overview" ][ "author-identifier" ],
                  ) }
                  dValue={ author.identifier }
                  isOptional
                  isKeyPreformatted
                  isValuePreformatted
                />

                <DescriptionSection
                  dKey={ t(
                    ( t ) =>
                      t.seo[ "json-ld-overview" ][ "type-overview" ][
                        "web-page"
                      ][ "main-entity-overview" ][ "author-url" ],
                  ) }
                  dValue={ author.url }
                  isOptional
                  isKeyPreformatted
                  isValuePreformatted
                />
              </DescriptionList>
            </Details>
          }
          isKeyPreformatted
        />
      ) }

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
              "main-entity-overview"
            ].url,
        ) }
        dValue={ url }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      { ! interactionStatistic ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "main-entity-overview"
              ][ "interaction-statistic" ],
          ) }
          dValue={
            <Details
              summary={
                <Preformatted>{ interactionStatistic.length }</Preformatted>
              }
            >
              <OneOrManyItems
                item={ interactionStatistic }
                itemElement={ ( {
                  "@type": type,
                  interactionType,
                  userInteractionCount,
                } ) => {
                  return (
                    <DescriptionList isNested>
                      <DescriptionSection
                        dKey={ t(
                          ( t ) =>
                            t.seo[ "json-ld-overview" ][ "type-overview" ][
                              "web-page"
                            ][ "main-entity-overview" ][
                              "interaction-statistic-type"
                            ],
                        ) }
                        dValue={ type }
                        isOptional
                        isKeyPreformatted
                        isValuePreformatted
                      />

                      <DescriptionSection
                        dKey={ t(
                          ( t ) =>
                            t.seo[ "json-ld-overview" ][ "type-overview" ][
                              "web-page"
                            ][ "main-entity-overview" ][
                              "interaction-statistic-interaction-type"
                            ],
                        ) }
                        dValue={ interactionType }
                        isOptional
                        isKeyPreformatted
                        isValuePreformatted
                      />

                      <DescriptionSection
                        dKey={ t(
                          ( t ) =>
                            t.seo[ "json-ld-overview" ][ "type-overview" ][
                              "web-page"
                            ][ "main-entity-overview" ][
                              "interaction-statistic-user-interaction-count"
                            ],
                        ) }
                        dValue={ userInteractionCount }
                        isOptional
                        isKeyPreformatted
                        isValuePreformatted
                      />
                    </DescriptionList>
                  );
                } }
              />
            </Details>
          }
          isKeyPreformatted
        />
      ) }

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
              "main-entity-overview"
            ][ "comment-count" ],
        ) }
        dValue={ commentCount }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      { ! comments ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "main-entity-overview"
              ][ "comments" ],
          ) }
          dValue={
            <Details
              summary={ <Preformatted>{ comments.length }</Preformatted> }
            >
              <OneOrManyItems
                item={ comments }
                itemElement={ ( comment ) => <Comment comment={ comment } /> }
              />
            </Details>
          }
          isKeyPreformatted
        />
      ) }
    </DescriptionList>
  );
}

interface ICommentProps {
  comment: IElementType<
    Required< Required< IWebPageJSONLD >[ "mainEntity" ] >[ "comment" ]
  >;
}

function Comment( { comment }: ICommentProps ) {
  const { t } = useTranslation();

  const {
    "@type": type,
    datePublished,
    identifier,
    text: body,
    url,
    author,
  } = comment;

  return (
    <DescriptionList>
      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
              "main-entity-overview"
            ][ "comment-overview" ].type,
        ) }
        dValue={ type }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
              "main-entity-overview"
            ][ "comment-overview" ].identifier,
        ) }
        dValue={ identifier }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
              "main-entity-overview"
            ][ "comment-overview" ].body,
        ) }
        dValue={ body }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
              "main-entity-overview"
            ][ "comment-overview" ][ "date-published" ],
        ) }
        dValue={ datePublished }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />

      { ! author ? undefined : (
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "main-entity-overview"
              ][ "comment-overview" ].author,
          ) }
          dValue={
            <Details summary={ <Preformatted>{ author.name }</Preformatted> }>
              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ][
                      "web-page"
                    ][ "main-entity-overview" ][ "comment-overview" ][
                      "author-overview"
                    ].type,
                ) }
                dValue={ author[ "@type" ] }
                isOptional
                isKeyPreformatted
                isValuePreformatted
              />

              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ][
                      "web-page"
                    ][ "main-entity-overview" ][ "comment-overview" ][
                      "author-overview"
                    ].identifier,
                ) }
                dValue={ author.identifier }
                isOptional
                isKeyPreformatted
                isValuePreformatted
              />

              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ][
                      "web-page"
                    ][ "main-entity-overview" ][ "comment-overview" ][
                      "author-overview"
                    ][ "alternate-name" ],
                ) }
                dValue={ author.alternateName }
                isOptional
                isKeyPreformatted
                isValuePreformatted
              />

              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ][
                      "web-page"
                    ][ "main-entity-overview" ][ "comment-overview" ][
                      "author-overview"
                    ][ "thumbnail-url" ],
                ) }
                dValue={ author.thumbnailUrl }
                isOptional
                isKeyPreformatted
                isValuePreformatted
              />

              { ! author.image ? undefined : (
                <DescriptionSection
                  dKey={ t(
                    ( t ) =>
                      t.seo[ "json-ld-overview" ][ "type-overview" ][
                        "web-page"
                      ][ "main-entity-overview" ][ "comment-overview" ][
                        "author-overview"
                      ][ "images" ],
                  ) }
                  dValue={
                    <OneOrManyItems
                      item={ author.image }
                      itemElement={ ( image ) => (
                        <Preformatted>{ image }</Preformatted>
                      ) }
                    />
                  }
                  isOptional
                  isKeyPreformatted
                  isValuePreformatted
                />
              ) }

              <DescriptionSection
                dKey={ t(
                  ( t ) =>
                    t.seo[ "json-ld-overview" ][ "type-overview" ][
                      "web-page"
                    ][ "main-entity-overview" ][ "comment-overview" ][
                      "author-overview"
                    ][ "url" ],
                ) }
                dValue={ author.url }
                isOptional
                isKeyPreformatted
                isValuePreformatted
              />
            </Details>
          }
          isKeyPreformatted
        />
      ) }

      <DescriptionSection
        dKey={ t(
          ( t ) =>
            t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
              "main-entity-overview"
            ][ "comment-overview" ].url,
        ) }
        dValue={ url }
        isOptional
        isKeyPreformatted
        isValuePreformatted
      />
    </DescriptionList>
  );
}

interface IPublisherProps {
  publisher: Exclude< IWebPageJSONLD[ "publisher" ], undefined >;
}

function Publisher( { publisher }: IPublisherProps ) {
  const { t } = useTranslation();
  const { "@type": type, name, logo } = publisher;

  return (
    <Details summary={ type } isSummaryPreformatted>
      <DescriptionList>
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "publisher-overview"
              ].name,
          ) }
          dValue={ name }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        { ! logo ? undefined : (
          <DescriptionSection
            dKey={ t(
              ( t ) =>
                t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                  "publisher-overview"
                ].logo,
            ) }
            dValue={ <Logo logo={ logo } /> }
            isKeyPreformatted
          />
        ) }
      </DescriptionList>
    </Details>
  );
}

interface ILogoProps {
  logo: Exclude<
    IRequiredSome< IWebPageJSONLD, "publisher" >[ "publisher" ][ "logo" ],
    undefined
  >;
}

function Logo( { logo }: ILogoProps ) {
  const { t } = useTranslation();
  const { "@type": type, url, width, height } = logo;

  return (
    <Details summary={ type } isSummaryPreformatted>
      <DescriptionList>
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "publisher-overview"
              ][ "logo-overview" ].url,
          ) }
          dValue={ url }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "publisher-overview"
              ][ "logo-overview" ].width,
          ) }
          dValue={ width }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "publisher-overview"
              ][ "logo-overview" ].height,
          ) }
          dValue={ height }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />
      </DescriptionList>
    </Details>
  );
}

interface IVideoProps {
  video: IRequiredSome< IWebPageJSONLD, "video" >[ "video" ];
}

function Video( { video }: IVideoProps ) {
  const { t } = useTranslation();
  const {
    "@type": type,
    name,
    description,
    caption,
    thumbnail,
    thumbnailUrl,
    genre,
    actor,
    author,
    contentUrl,
    duration,
    datePublished,
    uploadDate,
    isFamilyFriendly,
    keywords,
    width,
    height,
    playerType,
    videoQuality,
    aggregateRating,
    associatedMedia,
    commentCount,
    interactionStatistic,
    url,
    embedUrl,
  } = video;

  return (
    <Details summary={ type } isSummaryPreformatted>
      <DescriptionList>
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "video-overview"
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
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "video-overview"
              ].description,
          ) }
          dValue={ description }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "video-overview"
              ].caption,
          ) }
          dValue={ caption }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "video-overview"
              ].thumbnail,
          ) }
          dValue={ thumbnail }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "video-overview"
              ][ "thumbnail-url" ],
          ) }
          dValue={ thumbnailUrl }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        { ! genre ? undefined : (
          <DescriptionSection
            dKey={ t(
              ( t ) =>
                t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                  "video-overview"
                ].genre,
            ) }
            dValue={
              <OneOrManyItems
                isOrdered
                summary={ genre.length }
                isSummaryPreformatted
                item={ genre }
                itemElement={ ( genre ) => String( genre ) }
                isItemPreformatted
              />
            }
            isKeyPreformatted
          />
        ) }

        { ! actor ? undefined : (
          <DescriptionSection
            dKey={ t(
              ( t ) =>
                t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                  "video-overview"
                ].actor,
            ) }
            dValue={
              <OneOrManyItems
                isOrdered
                summary={ actor.length }
                isSummaryPreformatted
                item={ actor }
                itemElement={ ( actor ) => {
                  const { "@type": type, name } = actor;

                  return (
                    <DescriptionList>
                      <DescriptionSection
                        dKey={ t(
                          ( t ) =>
                            t.seo[ "json-ld-overview" ][ "type-overview" ][
                              "web-page"
                            ][ "video-overview" ][ "actor-type" ],
                        ) }
                        dValue={ type }
                        isKeyPreformatted
                        isValuePreformatted
                      />

                      <DescriptionSection
                        dKey={ t(
                          ( t ) =>
                            t.seo[ "json-ld-overview" ][ "type-overview" ][
                              "web-page"
                            ][ "video-overview" ][ "actor-name" ],
                        ) }
                        dValue={ name }
                        isOptional
                        isKeyPreformatted
                        isValuePreformatted
                      />
                    </DescriptionList>
                  );
                } }
              />
            }
            isKeyPreformatted
          />
        ) }

        { ! author ? undefined : (
          <DescriptionSection
            dKey={ t(
              ( t ) =>
                t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                  "video-overview"
                ].author,
            ) }
            dValue={
              <Details summary={ author[ "@type" ] }>
                <DescriptionList>
                  <DescriptionSection
                    dKey={ t(
                      ( t ) =>
                        t.seo[ "json-ld-overview" ][ "type-overview" ][
                          "web-page"
                        ][ "video-overview" ][ "author-name" ],
                    ) }
                    dValue={ author.name }
                    isOptional
                    isKeyPreformatted
                    isValuePreformatted
                  />

                  <DescriptionSection
                    dKey={ t(
                      ( t ) =>
                        t.seo[ "json-ld-overview" ][ "type-overview" ][
                          "web-page"
                        ][ "video-overview" ][ "author-url" ],
                    ) }
                    dValue={ author.url }
                    isOptional
                    isKeyPreformatted
                    isValuePreformatted
                  />
                </DescriptionList>
              </Details>
            }
            isKeyPreformatted
          />
        ) }

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "video-overview"
              ][ "content-url" ],
          ) }
          dValue={ contentUrl }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "video-overview"
              ].duration,
          ) }
          dValue={ duration }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "video-overview"
              ][ "date-published" ],
          ) }
          dValue={ datePublished }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "video-overview"
              ][ "upload-date" ],
          ) }
          dValue={ uploadDate }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "video-overview"
              ][ "is-family-friendly" ],
          ) }
          dValue={ isFamilyFriendly }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        { ! keywords ? undefined : (
          <DescriptionSection
            dKey={ t(
              ( t ) =>
                t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                  "video-overview"
                ].keywords,
            ) }
            dValue={
              <OneOrManyItems
                isOrdered
                summary={ keywords.length }
                isSummaryPreformatted
                item={ keywords }
                itemElement={ ( keyword ) => String( keyword ) }
                isItemPreformatted
              />
            }
            isKeyPreformatted
          />
        ) }

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "video-overview"
              ].width,
          ) }
          dValue={ width }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "video-overview"
              ].height,
          ) }
          dValue={ height }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "video-overview"
              ][ "player-type" ],
          ) }
          dValue={ playerType }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "video-overview"
              ][ "video-quality" ],
          ) }
          dValue={ videoQuality }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        { ! aggregateRating ? undefined : (
          <DescriptionSection
            dKey={ t(
              ( t ) =>
                t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                  "video-overview"
                ][ "aggregate-rating" ],
            ) }
            dValue={
              <Details summary={ aggregateRating[ "@type" ] }>
                <DescriptionList>
                  <DescriptionSection
                    dKey={ t(
                      ( t ) =>
                        t.seo[ "json-ld-overview" ][ "type-overview" ][
                          "web-page"
                        ][ "video-overview" ][
                          "aggregate-rating-rating-count"
                        ],
                    ) }
                    dValue={ aggregateRating.ratingCount }
                    isOptional
                    isKeyPreformatted
                    isValuePreformatted
                  />

                  <DescriptionSection
                    dKey={ t(
                      ( t ) =>
                        t.seo[ "json-ld-overview" ][ "type-overview" ][
                          "web-page"
                        ][ "video-overview" ][
                          "aggregate-rating-rating-value"
                        ],
                    ) }
                    dValue={ aggregateRating.ratingValue }
                    isOptional
                    isKeyPreformatted
                    isValuePreformatted
                  />

                  <DescriptionSection
                    dKey={ t(
                      ( t ) =>
                        t.seo[ "json-ld-overview" ][ "type-overview" ][
                          "web-page"
                        ][ "video-overview" ][ "aggregate-rating-best-rating" ],
                    ) }
                    dValue={ aggregateRating.bestRating }
                    isOptional
                    isKeyPreformatted
                    isValuePreformatted
                  />

                  <DescriptionSection
                    dKey={ t(
                      ( t ) =>
                        t.seo[ "json-ld-overview" ][ "type-overview" ][
                          "web-page"
                        ][ "video-overview" ][
                          "aggregate-rating-worst-rating"
                        ],
                    ) }
                    dValue={ aggregateRating.worstRating }
                    isOptional
                    isKeyPreformatted
                    isValuePreformatted
                  />
                </DescriptionList>
              </Details>
            }
            isKeyPreformatted
          />
        ) }

        { ! associatedMedia ? undefined : (
          <DescriptionSection
            dKey={ t(
              ( t ) =>
                t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                  "video-overview"
                ][ "associated-media" ],
            ) }
            dValue={
              <OneOrManyItems
                isOrdered
                summary={ associatedMedia.length }
                isSummaryPreformatted
                item={ associatedMedia }
                itemElement={ ( media ) => {
                  const { "@type": type, name, url } = media;

                  return (
                    <DescriptionList>
                      <DescriptionSection
                        dKey={ t(
                          ( t ) =>
                            t.seo[ "json-ld-overview" ][ "type-overview" ][
                              "web-page"
                            ][ "video-overview" ][ "associated-media-type" ],
                        ) }
                        dValue={ type }
                        isOptional
                        isKeyPreformatted
                        isValuePreformatted
                      />

                      <DescriptionSection
                        dKey={ t(
                          ( t ) =>
                            t.seo[ "json-ld-overview" ][ "type-overview" ][
                              "web-page"
                            ][ "video-overview" ][ "associated-media-name" ],
                        ) }
                        dValue={ name }
                        isOptional
                        isKeyPreformatted
                        isValuePreformatted
                      />

                      <DescriptionSection
                        dKey={ t(
                          ( t ) =>
                            t.seo[ "json-ld-overview" ][ "type-overview" ][
                              "web-page"
                            ][ "video-overview" ][ "associated-media-url" ],
                        ) }
                        dValue={ url }
                        isOptional
                        isKeyPreformatted
                        isValuePreformatted
                      />
                    </DescriptionList>
                  );
                } }
              />
            }
            isKeyPreformatted
          />
        ) }

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "video-overview"
              ][ "comment-count" ],
          ) }
          dValue={ commentCount }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "video-overview"
              ][ "interaction-statistic" ],
          ) }
          dValue={ interactionStatistic }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "video-overview"
              ].url,
          ) }
          dValue={ url }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "json-ld-overview" ][ "type-overview" ][ "web-page" ][
                "video-overview"
              ][ "embed-url" ],
          ) }
          dValue={ embedUrl }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />
      </DescriptionList>
    </Details>
  );
}
