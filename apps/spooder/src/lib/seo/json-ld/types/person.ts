import { mergeSets } from "@repo/ui/sets";
import { baseKnownKeys, type IValidJSONLD } from "../types";

export interface IPersonJSONLD extends IValidJSONLD {
  "@type": "Person";
  name?: string;
  birthDate?: string;
  gender?: string;
  nationality?: string;
  jobTitle?: string;
  image?: string;
  description?: string;
  url?: string;
  sameAs?: string[];
}

export const personKeys = mergeSets(
  baseKnownKeys,
  new Set< keyof IPersonJSONLD >( [
    "name",
    "image",
    "description",
    "jobTitle",
    "gender",
    "nationality",
    "birthDate",
    "url",
    "sameAs"
  ] ),
);
