import { DescriptionList, DescriptionSection } from "@repo/ui/description-list";
import { Details } from "@repo/ui/details";
import { Preformatted } from "@repo/ui/formatting";
import { List, ListItem, OneOrManyItems } from "@repo/ui/lists";
import { useTranslation } from "#hooks";
import type { IHTTPEquiv, IHTTPEquivTag } from "#lib/seo";

interface IProps {
  httpEquiv: IHTTPEquiv;
}

interface IHTTPEquivTagProps {
  tag: IHTTPEquivTag;
}

export function HTTPEquivView( { httpEquiv }: IProps ) {
  const { t } = useTranslation();
  const { known, unknown } = httpEquiv;

  return (
    <DescriptionList>
      { ! known ? undefined : (
        <DescriptionSection
          dKey={ t( ( t ) => t.seo[ "http-equiv-overview" ].known ) }
          dValue={
            <Details summary={ known.length }>
              <OneOrManyItems
                item={ known }
                itemElement={ ( tag ) => <HTTPEquivTag tag={ tag } /> }
              />
            </Details>
          }
          isKeyPreformatted
        />
      ) }

      { ! unknown ? undefined : (
        <DescriptionSection
          dKey={ t( ( t ) => t.seo[ "http-equiv-overview" ].unknown ) }
          dValue={
            <Details summary={ unknown.length }>
              <OneOrManyItems
                item={ unknown }
                itemElement={ ( tag ) => <HTTPEquivTag tag={ tag } /> }
              />
            </Details>
          }
          isKeyPreformatted
        />
      ) }
    </DescriptionList>
  );
}

function HTTPEquivTag( { tag }: IHTTPEquivTagProps ) {
  const { t } = useTranslation();
  const { content, httpEquiv, unknownAttributes } = tag;

  return (
    <Details summary={ httpEquiv } isSummaryPreformatted>
      <DescriptionList>
        <DescriptionSection
          dKey={ t(
            ( t ) =>
              t.seo[ "http-equiv-overview" ][ "tag-overview" ][ "content" ],
          ) }
          dValue={ content }
          isOptional
          isKeyPreformatted
          isValuePreformatted
        />

        { ! unknownAttributes ? undefined : (
          <DescriptionSection
            dKey={ t(
              ( t ) =>
                t.seo[ "http-equiv-overview" ][ "tag-overview" ][
                  "unknown-attributes"
                ],
            ) }
            dValue={
              <Details
                summary={
                  <Preformatted>{ unknownAttributes.size }</Preformatted>
                }
              >
                <List>
                  { Array.from( unknownAttributes.entries() ).map(
                    ( [ key, value ] ) => (
                      <ListItem key={ key }>
                        <DescriptionList>
                          <DescriptionSection
                            dKey={ key }
                            dValue={
                              <OneOrManyItems
                                item={ value }
                                itemElement={ ( value ) => (
                                  <Preformatted>{ value }</Preformatted>
                                ) }
                              />
                            }
                            isKeyPreformatted
                          />
                        </DescriptionList>
                      </ListItem>
                    ),
                  ) }
                </List>
              </Details>
            }
            isKeyPreformatted
          />
        ) }
      </DescriptionList>
    </Details>
  );
}
