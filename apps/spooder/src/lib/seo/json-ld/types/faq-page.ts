import { mergeSets } from "@repo/ui/sets";
import { baseKnownKeys, type IValidJSONLD } from "../types";

export interface IFAQPageJSONLD extends IValidJSONLD {
  "@type": "FAQPage";
  mainEntity?: {
    "@type": "Question";
    name?: string;
    acceptedAnswer?: {
      "@type": "Answer";
      text?: string;
    };
  }[];
}

export const faqPageKeys = mergeSets(
  baseKnownKeys,
  new Set< keyof IFAQPageJSONLD >( [ "mainEntity" ] ),
);
