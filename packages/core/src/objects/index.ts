import { isEmptyArray } from "#arrays";
import { isNullish } from "#utils";

export function addValueToObject< ObjectType extends object>(
  object: ObjectType,
  key: keyof ObjectType,
  value: unknown,
  isMany?: boolean
): void {
  if ( isNullish( value ) ) {
    return;
  }

  const oldValue = object[ key ];

  if ( isNullish( oldValue ) ) {
    // @ts-expect-error too much of a hassle
    object[ key ] = isMany ? [value] : value;

    return;
  }

  if ( Array.isArray( oldValue ) ) {
    oldValue.push( value );

    return;
  }

  // @ts-expect-error too much of a hassle
  object[ key ] = [ oldValue, value ];
}

export function isEmptyObject( input: object ): boolean {
  return isEmptyArray( Object.keys( input ) );
}
