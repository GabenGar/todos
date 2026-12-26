import { mergeSets } from "@repo/ui/sets";
import { baseKnownKeys, type IValidJSONLD } from "../types";

export interface ITechArticleJSONLD extends IValidJSONLD {
  "@type": "TechArticle",
  "headline"?: string
  "datePublished"?: string,
  "url"?: string,
}

export const techArticleKeys = mergeSets(
  baseKnownKeys,
  new Set< keyof ITechArticleJSONLD >( [
    "headline",
    "datePublished",
    "url",
  ] ),
);