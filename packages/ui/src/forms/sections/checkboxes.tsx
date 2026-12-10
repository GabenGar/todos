import type { ReactNode } from "react";
import { createBlockComponent } from "#meta";
import type { IRequiredSome } from "#types";
import { Fieldset, type IFieldsetProps } from "../fieldset";
import { InputSectionCheckBox } from "./checkbox";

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
  ...props
}: IInputSectionCheckBoxesProps ) {
  return (
    <Fieldset { ...props }>
      { checkboxes.map( ( { label, value, isChecked }, index ) => (
        <InputSectionCheckBox
          key={ `${ id }${ name }${ value }${ index }` }
          id={ `${ id }${ name }${ value }` }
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
