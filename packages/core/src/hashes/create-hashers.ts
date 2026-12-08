import type { IHasher } from "hash-wasm";
import { createHasher } from "./create-hasher.js";
import type { ISupportedHash } from "./types.js";

type IHashers< HashType extends ISupportedHash > = Record< HashType, IHasher >;

/**
 * Create hasher dictionary for one or more hash types.
 * @param hashTypeOrTypes
 * Hash types to create hashes for.
 * @param inputHashers
 * A dictionary of hashers with unknown state.
 *
 * @returns A dictionary of hashes with reset state. If input hashers are provided,
 */
export async function createHashers< HashType extends ISupportedHash >(
  hashTypeOrTypes: HashType | ReadonlySet< HashType >,
  inputHashers?: IHashers< ISupportedHash >,
): Promise< IHashers< HashType > > {
  const resolvedHashers = (
    ! inputHashers ? {} : inputHashers
  ) as IHashers< HashType >;

  if ( typeof hashTypeOrTypes === "string" ) {
    const currentHasher = resolvedHashers[ hashTypeOrTypes ];

    if ( ! currentHasher ) {
      resolvedHashers[ hashTypeOrTypes ] =
        await createHasher( hashTypeOrTypes );
    } else {
      resolvedHashers[ hashTypeOrTypes ].init();
    }

    return resolvedHashers;
  }

  for ( const hashType of hashTypeOrTypes.values() ) {
    const currentHasher = resolvedHashers[ hashType ];

    if ( ! currentHasher ) {
      resolvedHashers[ hashType ] = await createHasher( hashType );
    } else {
      resolvedHashers[ hashType ].init();
    }
  }

  return resolvedHashers;
}
