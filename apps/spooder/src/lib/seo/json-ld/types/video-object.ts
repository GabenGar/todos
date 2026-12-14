import { mergeSets } from "@repo/ui/sets";
import { baseKnownKeys, type IValidJSONLD } from "../types";

export interface IVideoObjectJSONLD extends IValidJSONLD {
  "@type": "VideoObject";
  name?: string;
  description?: string;
  uploadDate?: string;
  isFamilyFriendly?: boolean;
  url?: string;
  thumbnailUrl?: string;
  duration?: string;
  contentUrl?: string;
  actor?: { "@type": "Person"; name?: string }[];
}

export const videoObjectKeys = mergeSets(
  baseKnownKeys,
  new Set< keyof IVideoObjectJSONLD >( [
    "actor",
    "contentUrl",
    "description",
    "duration",
    "isFamilyFriendly",
    "name",
    "thumbnailUrl",
    "uploadDate",
    "url",
  ] ),
);