import { mergeSets } from "@repo/ui/sets";
import { baseKnownKeys, type IValidJSONLD } from "../types";

export interface IBlogPostingJSONLD extends IValidJSONLD {
  "@type": "BlogPosting";
  mainEntityOfPage?: {
    "@type": "WebPage";
    "@id"?: string;
  };
  name?: string;
  headline?: string;
  description?: string;
  abstract?: string;
  inLanguage?: string;
  isFamilyFriendly?: "true" | "false";
  author?: {
    "@type": "Person";
    name?: string;
    url?: string;
  };
  creator?: {
    "@type": "Person";
    name?: string;
    url?: string;
  };
  copyrightHolder?: {
    "@type": "Person";
    name?: string;
  };
  copyrightYear?: string;
  datePublished?: string;
  dateCreated?: string;
  dateModified?: string;
  publisher?: {
    "@type": "Organization";
    name?: string;
    url?: string;
    logo?: {
      "@type": "ImageObject";
      url?: string;
    };
  };
  url?: string;
  /**
   * A stringified integer
   */
  wordCount?: string;
  image?: string;
  /**
   * A string which is comma-delimited kist of tags.
   */
  keywords?: string;
}

export const blogPostingKeys = mergeSets(
  baseKnownKeys,
  new Set< keyof IBlogPostingJSONLD >( [
    "abstract",
    "author",
    "copyrightHolder",
    "copyrightYear",
    "creator",
    "dateCreated",
    "dateModified",
    "datePublished",
    "description",
    "headline",
    "image",
    "inLanguage",
    "isFamilyFriendly",
    "keywords",
    "mainEntityOfPage",
    "name",
    "publisher",
    "url",
    "wordCount",
  ] ),
);
