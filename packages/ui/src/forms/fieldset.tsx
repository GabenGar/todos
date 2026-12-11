import type { ReactNode } from "react";
import { Details } from "#details";
import {
  createBlockComponent,
  type IBaseComponentPropsWithChildren,
} from "#meta";

export interface IFieldsetProps
  extends IBaseComponentPropsWithChildren< "fieldset" > {
  legend: ReactNode;
  summary?: ReactNode;
  detailsClassName?: string;
}

export const Fieldset = createBlockComponent( undefined, Component );

function Component( {
  legend,
  summary,
  detailsClassName,
  children,
  ...props
}: IFieldsetProps ) {
  return (
    <fieldset { ...props }>
      <legend>{ legend }</legend>

      { ! summary ? (
        children
      ) : (
        <Details contentClassname={ detailsClassName } summary={ summary }>
          { children }
        </Details>
      ) }
    </fieldset>
  );
}
