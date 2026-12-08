export type ISupportedHash =
  | "md5"
  | "sha1"
  | "sha3"
  | "sha256"
  | "sha512"
  | "adler32"
  | "md4"
  | "ripemd160"
  | "sha224"
  | "sha384"
  | "sm3"
  | "whirlpool";

export type IHashData< HashType extends ISupportedHash > = Record<
  HashType,
  string
>;
