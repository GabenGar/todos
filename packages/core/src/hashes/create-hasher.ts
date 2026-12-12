import {
  createAdler32,
  createKeccak,
  createMD4,
  createMD5,
  createRIPEMD160,
  createSHA1,
  createSHA3,
  createSHA224,
  createSHA256,
  createSHA384,
  createSHA512,
  createSM3,
  createWhirlpool,
  type IHasher,
} from "hash-wasm";
import { CoreError } from "#errors";
import type { ISupportedHash } from "./types.js";

export async function createHasher(
  hashType: ISupportedHash,
): Promise< IHasher > {
  let hasher: IHasher;

  switch ( hashType ) {
    case "md4": {
      hasher = await createMD4();

      break;
    }

    case "md5": {
      hasher = await createMD5();

      break;
    }

    case "sha1": {
      hasher = await createSHA1();

      break;
    }

    case "sha2-224": {
      hasher = await createSHA224();

      break;
    }

    case "sha2-256": {
      hasher = await createSHA256();

      break;
    }

    case "sha2-384": {
      hasher = await createSHA384();

      break;
    }

    case "sha2-512": {
      hasher = await createSHA512();

      break;
    }

    case "sha3-224": {
      hasher = await createSHA3( 224 );

      break;
    }

    case "sha3-256": {
      hasher = await createSHA3( 256 );

      break;
    }

    case "sha3-384": {
      hasher = await createSHA3( 384 );

      break;
    }

    case "sha3-512": {
      hasher = await createSHA3( 512 );

      break;
    }

    case "adler32": {
      hasher = await createAdler32();

      break;
    }

    case "ripemd160": {
      hasher = await createRIPEMD160();

      break;
    }

    case "sm3": {
      hasher = await createSM3();

      break;
    }

    case "whirlpool": {
      hasher = await createWhirlpool();

      break;
    }

    case "keccak-224": {
      hasher = await createKeccak( 224 );

      break;
    }
    case "keccak-256": {
      hasher = await createKeccak( 256 );

      break;
    }
    case "keccak-384": {
      hasher = await createKeccak( 384 );

      break;
    }
    case "keccak-512": {
      hasher = await createKeccak( 512 );

      break;
    }

    default: {
      throw new CoreError(
        `Unknown hash type "${ hashType satisfies never }"`,
      );
    }
  }

  return hasher;
}
