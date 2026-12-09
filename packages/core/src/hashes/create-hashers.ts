import { createHasher } from "./create-hasher.js";
import {
  type IHashers,
  type ISupportedHash,
  supportedHashes,
} from "./types.js";

interface IResult< HashType extends ISupportedHash > {
  hashTypes: ReadonlySet< HashType >;
  hashers: IHashers< HashType >;
}

/**
 * Create hasher dictionary for one or more hash types.
 * @param hashTypeOrTypes
 * Hash types to create hashes for.
 * @param inputHashers
 * A dictionary of hashers with unknown state.
 *
 * @returns
 * A dictionary of hashers with reset state and resolved hash types used for them. If input hashers are provided, return them instead with reset state.
 */
export async function createHashers< HashType extends ISupportedHash >(
  hashTypeOrTypes?: HashType | ReadonlySet< HashType >,
  inputHashers?: IHashers< HashType >,
): Promise< IResult< HashType > > {
  const resolvedHashers = (
    ! inputHashers ? {} : inputHashers
  ) as IHashers< HashType >;
  const resolvedHashTypes = (
    ! hashTypeOrTypes
      ? supportedHashes
      : typeof hashTypeOrTypes !== "string"
        ? hashTypeOrTypes
        : new Set( [ hashTypeOrTypes ] )
  ) as ReadonlySet< HashType >;

  for ( const hashType of resolvedHashTypes.values() ) {
    const currentHasher = resolvedHashers[ hashType ];

    if ( ! currentHasher ) {
      resolvedHashers[ hashType ] = await createHasher( hashType );
    } else {
      resolvedHashers[ hashType ].init();
    }
  }

  const result: IResult< HashType > = {
    hashTypes: resolvedHashTypes,
    hashers: resolvedHashers,
  };

  return result;
}
