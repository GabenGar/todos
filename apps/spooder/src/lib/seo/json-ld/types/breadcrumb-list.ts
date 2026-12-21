import { mergeSets } from "@repo/ui/sets";
import { baseKnownKeys, type IValidJSONLD } from "../types";

export interface IBreadcrumbListJSONLD extends IValidJSONLD {
  "@type": "BreadcrumbList";
  itemListElement?: {
    "@type": string;
    position?: number;
    name?: string;
    item?: string;
  }[];
}

export const breadcrumbListKeys = mergeSets(
  baseKnownKeys,
  new Set< keyof IBreadcrumbListJSONLD >( [ "itemListElement" ] ),
);
