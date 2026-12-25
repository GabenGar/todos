import { mergeSets } from "@repo/ui/sets";
import { baseKnownKeys, type IValidJSONLD } from "../types";

export interface IWebSiteJSONLD extends IValidJSONLD {
  "@type": "WebSite";
  name?: string;
  alternateName?: string | string[];
  description?: string;
  url?: string;
  inLanguage?: string | string[];
  potentialAction?: {
    "@type": "SearchAction";
    "query-input"?: string;
    target?: {
      "@type"?: "EntryPoint";
      urlTemplate?: string;
    };
  };
  author?: {
    "@id"?: string
  }
  publisher?: {
    "@id"?: string;
  };
}

export const websiteKeys = mergeSets(
  baseKnownKeys,
  new Set< keyof IWebSiteJSONLD >( [
    "name",
    "alternateName",
    "description",
    "url",
    "inLanguage",
    "potentialAction",
    "author",
    "publisher",
  ] ),
);
