import type { IHasher } from "hash-wasm";

export type ISupportedHash =
  | "md4"
  | "md5"
  | "sha1"
  | "sha2-224"
  | "sha2-256"
  | "sha2-384"
  | "sha2-512"
  | "sha3-224"
  | "sha3-256"
  | "sha3-384"
  | "sha3-512"
  | "adler32"
  | "ripemd160"
  | "sm3"
  | "whirlpool"
  | "keccak-224"
  | "keccak-256"
  | "keccak-384"
  | "keccak-512";

export const supportedHashes = new Set( [
  "adler32",
  "keccak-224",
  "keccak-256",
  "keccak-384",
  "keccak-512",
  "md4",
  "md5",
  "ripemd160",
  "sha1",
  "sha2-224",
  "sha2-256",
  "sha2-384",
  "sha2-512",
  "sha3-224",
  "sha3-256",
  "sha3-384",
  "sha3-512",
  "sm3",
  "whirlpool",
] ) as ReadonlySet< ISupportedHash >;

export type IHashData< HashType extends ISupportedHash = ISupportedHash > =
  Record< HashType, string >;

export type IHashers< HashType extends ISupportedHash > = Record<
  HashType,
  IHasher
>;
