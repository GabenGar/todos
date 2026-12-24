import { mergeSets } from "@repo/ui/sets";
import { baseKnownKeys, type IValidJSONLD } from "../types";

export interface IProductJSONLD extends IValidJSONLD {
  "@type": "Product";
  name?: string;
  description?: string;
  sku?: string;
  offers?: {
    "@type": string;
    url?: string;
    availability?: string;
    price?: number;
    priceCurrency?: string;
  };
  aggregateRating?: {
    "@type": string;
    ratingValue?: number;
    worstRating?: number;
    bestRating?: number;
    reviewCount?: number;
  };
  image?: string[];
  brand?: {
    "@type": string;
    name?: string;
  };
}

export const productKeys = mergeSets(
  baseKnownKeys,
  new Set< keyof IProductJSONLD >( [
    "name",
    "description",
    "sku",
    "offers",
    "aggregateRating",
    "image",
    "brand",
  ] ),
);
