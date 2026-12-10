import type { ReactNode } from "react";
import {
  createBlockComponent,
  type IBaseComponentPropsWithChildren,
} from "#meta";

export interface IFieldsetProps extends IBaseComponentPropsWithChildren< "fieldset" > {
  legend: ReactNode;
}

export const Fieldset = createBlockComponent( undefined, Component );

function Component( { legend, children, ...props }: IFieldsetProps ) {
  return (
    <fieldset { ...props }>
      <legend>{ legend }</legend>
      { children }
    </fieldset>
  );
}
