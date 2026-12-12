import clsx from "clsx";
import type { ReactNode } from "react";
import { createBlockComponent } from "#meta";
import type { IRequiredSome } from "#types";
import { Fieldset, type IFieldsetProps } from "../fieldset";
import { InputSectionCheckBox } from "./checkbox";
//

import styles from "./checkboxes.module.scss";

interface IInputSectionCheckBoxesProps
  extends IRequiredSome< IFieldsetProps, "id" | "name" | "form" > {
  checkboxes: ICheckboxProps[];
}

interface ICheckboxProps {
  value: string;
  isChecked?: boolean;
  label: ReactNode;
}

export const InputSectionCheckBoxes = createBlockComponent(
  undefined,
  Component,
);

function Component( {
  checkboxes,
  id,
  name,
  form,
  summary,
  className,
  ...props
}: IInputSectionCheckBoxesProps ) {
  return (
    <Fieldset
      className={ summary ? undefined : clsx( className, styles.list ) }
      detailsClassName={
        ! summary ? undefined : clsx( className, styles.list )
      }
      summary={ summary }
      { ...props }
    >
      { checkboxes.map( ( { label, value, isChecked }, index ) => (
        <InputSectionCheckBox
          key={ `${ id }${ name }${ value }${ index }` }
          id={ `${ id }${ name }${ value }` }
          className={ styles.section }
          form={ form }
          name={ name }
          defaultValue={ value }
          defaultChecked={ isChecked }
        >
          { label }
        </InputSectionCheckBox>
      ) ) }
    </Fieldset>
  );
}
