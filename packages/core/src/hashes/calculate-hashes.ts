import type { IHasher } from "hash-wasm";
import type { IProgressFunction } from "#progress";
import { createHashers } from "./create-hashers.js";
import type { IHashData, IHashers, ISupportedHash } from "./types.js";

interface IResult< HashType extends ISupportedHash > {
  hashes: Record< HashType, string >;
  hashers: Record< HashType, IHasher >;
}

export async function calculateHashes< HashType extends ISupportedHash >(
  input: File,
  hashTypeOrTypes?: HashType | ReadonlySet< HashType >,

  onProgress?: IProgressFunction,
  inputHashers?: IHashers< HashType >,
): Promise< IResult< HashType > > {
  const { hashTypes, hashers } = await createHashers(
    hashTypeOrTypes,
    inputHashers,
  );

  const hasherValues: IHasher[] = Object.values( hashers );

  const readableStream = input.stream();
  const total = input.size;
  let current = 0;

  for await ( const chunk of readableStream ) {
    for ( const hasher of hasherValues ) {
      hasher.update( chunk );
    }

    current += chunk.byteLength;

    if ( onProgress ) {
      await onProgress( current, total );
    }
  }

  const hashes = {} as IHashData< HashType >;

  for ( const hashType of hashTypes ) {
    const hash = hashers[ hashType ].digest();
    hashes[ hashType ] = hash;

    hashers[ hashType ].init();
  }

  const result: IResult< HashType > = {
    hashes,
    hashers,
  };

  return result;
}
