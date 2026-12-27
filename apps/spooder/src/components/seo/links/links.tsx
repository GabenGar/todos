import type { IElementType, IRequiredSome } from "@repo/core/types";
import { DescriptionList, DescriptionSection } from "@repo/ui/description-list";
import { Details } from "@repo/ui/details";
import { OneOrManyItems } from "@repo/ui/lists";
import { useTranslation } from "#hooks";
import type { ISEO } from "#lib/seo";

interface IProps {
  links: IRequiredSome< ISEO, "links" >[ "links" ];
}

export function SEOLinks( { links }: IProps ) {
  return (
    <OneOrManyItems
      isOrdered
      summary={ links.length }
      isSummaryPreformatted
      item={ links }
      itemElement={ ( link ) => <SEOLink link={ link } /> }
    />
  );
}

interface ILinkProps {
  link: IElementType< IProps[ "links" ] >;
}

function SEOLink( { link }: ILinkProps ) {
  const { t } = useTranslation();
  let rel: string | undefined = undefined;
  {
    const relValue = link.get( "rel" );
    rel = Array.isArray( relValue ) ? relValue.at( 0 ) : relValue;
  }

  return (
    <Details
      summary={
        ! rel
          ? t(
              ( t ) =>
                t.seo[ "links-overview" ][ "link-overview" ][ "key-count" ],
              { count: link.size },
            )
          : rel
      }
    >
      <DescriptionList>
        { Array.from( link.entries() ).map( ( [ key, value ] ) => {
          return (
            <DescriptionSection
              key={ key }
              dKey={ key }
              dValue={
                <OneOrManyItems
                  isOrdered
                  item={ value }
                  summary={
                    ! Array.isArray( value ) ? undefined : value.length
                  }
                  isSummaryPreformatted
                  itemElement={ ( value ) => value }
                  isItemPreformatted
                />
              }
              isKeyPreformatted
            />
          );
        } ) }
      </DescriptionList>
    </Details>
  );
}
