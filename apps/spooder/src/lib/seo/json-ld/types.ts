import { isObject } from "@repo/ui/objects";
import type { IElementType, IOneOrMany } from "@repo/ui/types";
import type { IArticleJSONLD } from "./types/article";
import type { IBlogPostingJSONLD } from "./types/blog-posting";
import type { IBreadcrumbListJSONLD } from "./types/breadcrumb-list";
import type { IFAQPageJSONLD } from "./types/faq-page";
import type { IOrganizationJSONLD } from "./types/organization";
import type { IPersonJSONLD } from "./types/person";
import type { IProductJSONLD } from "./types/product";
import type { IProfilePageJSONLD } from "./types/profile-page";
import type { ISoftwareApplicationJSONLD } from "./types/software-application";
import type { ITechArticleJSONLD } from "./types/tech-article";
import type { IVideoObjectJSONLD } from "./types/video-object";
import type { IWebPageJSONLD } from "./types/web-page";
import type { IWebSiteJSONLD } from "./types/web-site";

const knownJSONLDTypes = new Set<
  Exclude< IKnownJSONLD, IGraphJSONLD >[ "@type" ]
>( [
  "Organization",
  "SoftwareApplication",
  "FAQPage",
  "WebSite",
  "ProfilePage",
  "Article",
  "WebPage",
  "VideoObject",
  "BlogPosting",
  "BreadcrumbList",
  "Person",
  "Product",
  "TechArticle"
] );

type IKnownJSONLDType = IElementType< typeof knownJSONLDTypes >;

export type IJSONLD = IKnownJSONLD & {
  unknownKeys?: Map< string, IOneOrMany< unknown > >;
};

export type IKnownJSONLD =
  | IGraphJSONLD
  | IOrganizationJSONLD
  | ISoftwareApplicationJSONLD
  | IFAQPageJSONLD
  | IWebSiteJSONLD
  | IProfilePageJSONLD
  | IArticleJSONLD
  | IWebPageJSONLD
  | IVideoObjectJSONLD
  | IBlogPostingJSONLD
  | IPersonJSONLD
  | IBreadcrumbListJSONLD
  | IProductJSONLD
  | ITechArticleJSONLD;

export interface IValidJSONLD {
  "@context": string;
  "@type"?: string;
  "@id"?: string;
  "@graph"?: unknown[];
}

export interface IGraphJSONLD {
  "@context": string;
  "@graph": unknown[];
}

export interface IGraphJSONLDItem {
  "@id": string;
  "@type": string;
}

export function isGraphJSONLDItem( input: unknown ): input is IGraphJSONLDItem {
  const result =
    isObject( input ) &&
    "@id" in input &&
    typeof input[ "@id" ] === "string" &&
    "@type" in input &&
    typeof input[ "@type" ] === "string";

  return result;
}

export function isKnownJSONLDType( input: unknown ): input is IKnownJSONLDType {
  return knownJSONLDTypes.has( input as IKnownJSONLDType );
}

export const baseKnownKeys = new Set< keyof IValidJSONLD >( [
  "@context",
  "@type",
  "@id",
  "@graph",
] );

export interface IJSONLDMeta {
  items?: IOneOrMany< IJSONLD >;
  unknownItems?: IOneOrMany< IValidJSONLD >;
  invalidItems?: IOneOrMany< string >;
}
