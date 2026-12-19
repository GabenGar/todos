import type { ReactNode } from "react";
import { Preformatted } from "#formatting";
import type { IOneOrMany } from "#types";
import { type IListProps, List, ListItem } from "./list";

interface IProps< Type > extends Pick< IListProps, "isOrdered" > {
  item: IOneOrMany< Type >;
  itemElement: ( item: Type ) => ReactNode;
  isItemPreformatted?: boolean;
}

export function OneOrManyItems< Type >( {
  item,
  itemElement,
  isOrdered,
  isItemPreformatted,
}: IProps< Type > ) {
  return ! Array.isArray( item ) ? (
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
  );
}
