import { mergeSets } from "@repo/ui/sets";
import { baseKnownKeys, type IValidJSONLD } from "../types";

export interface ISoftwareApplicationJSONLD extends IValidJSONLD {
  "@type": "SoftwareApplication";
  name?: string;
  url?: string;
  applicationCategory?: string;
  operatingSystem?: string;
  description: string;
}

export const softwareApplicationKeys = mergeSets(
  baseKnownKeys,
  new Set< keyof ISoftwareApplicationJSONLD >( [
    "applicationCategory",
    "description",
    "name",
    "url",
    "operatingSystem",
  ] ),
);
