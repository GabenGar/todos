import clsx from "clsx";
import type { ReactNode } from "react";
import { Preformatted } from "#formatting";
import {
  createBlockComponent,
  type IBaseComponentPropsWithChildren,
} from "#meta";
//

import styles from "./details.module.scss";

export interface IDetailsProps
  extends IBaseComponentPropsWithChildren< "details" > {
  summary: ReactNode;
  isSummaryPreformatted?: boolean;
  contentClassname?: string;
}

export const Details = createBlockComponent( styles, Component );

function Component( {
  summary,
  isSummaryPreformatted,
  contentClassname,
  children,
  ...props
}: IDetailsProps ) {
  return (
    <details { ...props }>
      <summary className={ styles.summary }>
        { ! isSummaryPreformatted ? (
          summary
        ) : (
          <Preformatted>{ summary }</Preformatted>
        ) }
      </summary>
      
      <div className={ clsx( styles.content, contentClassname ) }>
        { children }
      </div>
    </details>
  );
}
