export function sleep( duration?: number ) {
  return new Promise( ( resolve ) => setTimeout( resolve, duration ) );
}

export function isNullish( input: unknown ): input is undefined | null {
  return input === undefined || input === null;
}
