import type { IElementType, IOneOrMany } from "@repo/ui/types";
import type { IArticleJSONLD } from "./types/article";
import type { IBlogPostingJSONLD } from "./types/blog-posting";
import type { IFAQPageJSONLD } from "./types/faq-page";
import type { IOrganizationJSONLD } from "./types/organization";
import type { IProfilePageJSONLD } from "./types/profile-page";
import type { ISoftwareApplicationJSONLD } from "./types/software-application";
import type { IVideoObjectJSONLD } from "./types/video-object";
import type { IWebPageJSONLD } from "./types/web-page";
import type { IWebSiteJSONLD } from "./types/web-site";

const knownJSONLDTypes = new Set< IKnownJSONLD[ "@type" ] >( [
  "Organization",
  "SoftwareApplication",
  "FAQPage",
  "WebSite",
  "ProfilePage",
  "Article",
  "WebPage",
  "VideoObject",
  "BlogPosting",
] );

type IKnownJSONLDType = IElementType< typeof knownJSONLDTypes >;

export type IJSONLD = IKnownJSONLD & {
  unknownKeys?: Map< string, IOneOrMany< unknown > >;
};

export type IKnownJSONLD =
  | IOrganizationJSONLD
  | ISoftwareApplicationJSONLD
  | IFAQPageJSONLD
  | IWebSiteJSONLD
  | IProfilePageJSONLD
  | IArticleJSONLD
  | IWebPageJSONLD
  | IVideoObjectJSONLD
  | IBlogPostingJSONLD;

export interface IValidJSONLD {
  "@context": string;
  "@type"?: string;
  "@id"?: string;
  "@graph"?: IValidJSONLD[]
}

export function isKnownJSONLDType( input: unknown ): input is IKnownJSONLDType {
  return knownJSONLDTypes.has( input as IKnownJSONLDType );
}

export const baseKnownKeys = new Set< keyof IValidJSONLD >( [
  "@context",
  "@type",
  "@id",
  "@graph"
] );

export interface IJSONLDMeta {
  items?: IOneOrMany< IJSONLD >;
  unknownItems?: IOneOrMany< IValidJSONLD >;
  invalidItems?: IOneOrMany< string >;
}
