import type { ReactNode } from "react";
import { Details, type IDetailsProps } from "#details";
import { Preformatted } from "#formatting";
import type { IOneOrMany, IPartialSome } from "#types";
import { type IListProps, List, ListItem } from "./list";

interface IProps< Type >
  extends Pick< IListProps, "isOrdered" >,
    Pick<
      IPartialSome< IDetailsProps, "summary" >,
      "summary" | "isSummaryPreformatted"
    > {
  item: IOneOrMany< Type >;
  itemElement: ( item: Type ) => ReactNode;
  isItemPreformatted?: boolean;
}

interface IWrapperProps
  extends Pick<
    IPartialSome< IDetailsProps, "summary" >,
    "summary" | "isSummaryPreformatted"
  > {
  children: ReactNode;
}

export function OneOrManyItems< Type >( {
  item,
  itemElement,
  isOrdered,
  isItemPreformatted,
  summary,
  isSummaryPreformatted,
}: IProps< Type > ) {
  return (
    <Wrapper
      summary={ summary }
      isSummaryPreformatted={ isSummaryPreformatted }
    >
      { ! Array.isArray( item ) ? (
        ! isItemPreformatted ? (
          itemElement( item )
        ) : (
          <Preformatted>{ itemElement( item ) }</Preformatted>
        )
      ) : (
        <List isOrdered={ isOrdered }>
          { item.map( ( item, index ) => (
            <ListItem key={ index }>
              { ! isItemPreformatted ? (
                itemElement( item )
              ) : (
                <Preformatted>{ itemElement( item ) }</Preformatted>
              ) }
            </ListItem>
          ) ) }
        </List>
      ) }
    </Wrapper>
  );
}

function Wrapper( {
  summary,
  isSummaryPreformatted,
  children,
}: IWrapperProps ) {
  return ! summary ? (
    children
  ) : (
    <Details
      summary={ summary }
      isSummaryPreformatted={ isSummaryPreformatted }
    >
      { children }
    </Details>
  );
}
