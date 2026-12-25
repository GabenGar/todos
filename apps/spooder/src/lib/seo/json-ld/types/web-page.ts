import { mergeSets } from "@repo/ui/sets";
import { baseKnownKeys, type IValidJSONLD } from "../types";

export interface IWebPageJSONLD extends IValidJSONLD {
  "@type": "WebPage";
  url?: string;
  name?: string;
  description?: string;
  inLanguage?: string;
  image?: string;
  author?: {
    "@id"?: string;
  };
  publisher?: {
    "@type": string;
    name?: string;
    logo?: {
      "@type": string;
      url?: string;
      width?: number;
      height?: number;
    };
  };
  mainEntity?: {
    "@type": "DiscussionForumPosting";
    url?: string;
    identifier?: string;
    author?: {
      "@type": "Person";
      name?: string;
      alternateName?: string;
      identifier?: string;
      url?: string;
    };
    text?: string;
    image?: string[];
    thumbnailUrl?: string;
    datePublished?: string;
    interactionStatistic?: {
      "@type": "InteractionCounter";
      interactionType?: string;
      userInteractionCount?: number;
    }[];
    commentCount?: number;
    comment?: {
      "@type": "Comment";
      url?: string;
      identifier?: string;
      author?: {
        "@type": "Person";
        name?: string;
        alternateName?: string;
        identifier?: string;
        url?: string;
        image?: string[];
        thumbnailUrl?: string;
      };
      text?: string;
      datePublished?: string;
    }[];
  };
  isPartOf?: {
    "@id"?: string;
  };

  breadcrumb?: IWebPageBreadcrumb;

  potentialAction?: {
    "@type": string;
    target?: string;
  };
  about?: {
    "@id"?: string;
  };

  video?: IWebPageVideo;
}

interface IWebPageBreadcrumb {
  "@type": string;
  "@id"?: string;
  itemListElement?: {
    "@type": string;
    position?: number;
    name?: string;
  };
}

interface IWebPageVideo {
  "@type": string;
  isFamilyFriendly?: string;
  "@id"?: string;
  url?: string;
  contentUrl?: string;
  embedUrl?: string;
  name?: string;
  description?: string;
  caption?: string;
  thumbnailUrl?: string;
  thumbnail?: string;
  videoQuality?: string;
  width?: number;
  height?: number;
  duration?: string;
  datePublished?: string;
  uploadDate?: string;
  commentCount?: number;
  author?: {
    "@type": string;
    url?: string;
    name?: string;
  };
  associatedMedia?: {
    "@type": string;
    url?: string;
    name?: string;
  }[];
  actor?: { "@type": string; name?: string }[];
  genre?: unknown[];
  keywords?: unknown[];
  interactionStatistic?: string[];
  aggregateRating?: {
    "@type": string;
    bestRating?: number;
    ratingCount?: number;
    ratingValue?: number;
    worstRating?: number;
  };
  playerType?: string[];
}

export const webPageKeys = mergeSets(
  baseKnownKeys,
  new Set< keyof IWebPageJSONLD >( [
    "mainEntity",
    "url",
    "about",
    "breadcrumb",
    "description",
    "inLanguage",
    "isPartOf",
    "name",
    "potentialAction",
    "author",
    "publisher",
    "video",
    "image",
  ] ),
);
