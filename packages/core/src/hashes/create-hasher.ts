import {
  createAdler32,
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
    case "md5": {
      hasher = await createMD5();

      break;
    }
    case "sha1": {
      hasher = await createSHA1();

      break;
    }

    case "sha3": {
      hasher = await createSHA3();

      break;
    }

    case "sha256": {
      hasher = await createSHA256();

      break;
    }

    case "sha512": {
      hasher = await createSHA512();

      break;
    }

    case "adler32": {
      hasher = await createAdler32();

      break;
    }
    case "md4": {
      hasher = await createMD4();

      break;
    }
    case "ripemd160": {
      hasher = await createRIPEMD160();

      break;
    }
    case "sha224": {
      hasher = await createSHA224();

      break;
    }
    case "sha384": {
      hasher = await createSHA384();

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

    default: {
      throw new CoreError(
        `Unknown hash type "${ hashType satisfies never }"`,
      );
    }
  }

  return hasher;
}
