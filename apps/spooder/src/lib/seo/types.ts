import type { IMaybe, IOneOrMany } from "@repo/ui/types";
import type { IElementAttributeMapping } from "#lib/dom";
import type { IJSONLDMeta } from "./json-ld/types";
import type { IKnownMetaName } from "./known-meta-names";

export const knownMetaAttributes = new Set( [ "name", "content" ] as const );

export interface ISEO {
  charSet?: IOneOrMany< string >;
  title?: IOneOrMany< string >;
  description?: IOneOrMany< IMetaTag >;
  applicationName?: IOneOrMany< IMetaTag >;
  author?: IOneOrMany< IMetaTag >;
  generator?: IOneOrMany< IMetaTag >;
  keywords?: IOneOrMany< IMetaTag >;
  referrer?: IOneOrMany< IMetaTag >;
  themeColor?: IOneOrMany< IMetaTag >;
  colorScheme?: IOneOrMany< IMetaTag >;
  responsiveEmbeddedSizing?: IOneOrMany< IMetaTag >;
  textScale?: IOneOrMany< IMetaTag >;
  viewport?: IOneOrMany< IMetaTag >;
  creator?: IOneOrMany< IMetaTag >;
  publisher?: IOneOrMany< IMetaTag >;
  googlebot?: IOneOrMany< IMetaTag >;
  robots?: IOneOrMany< IMetaTag >;
  openGraph?: IOpenGraph;
  twitter?: ITwitterTags;
  jsonLD?: IJSONLDMeta;
  httpEquiv?: IHTTPEquiv;
  miscellaneous?: IMiscellaneousMeta;
  links?: ILinks;
  unknownMetaTags: IUnknownMetaTag[];
  invalidMetaTags: IInvalidMetaTag[];
}

export interface IOpenGraph {
  prefix?: string;
  locale?: string;
  alternateLocales?: string[];
  type?: string;
  siteName?: string;
  title?: string;
  description?: string;
  image?: {
    url?: string;
    width?: string;
    height?: string;
    alt?: string;
    type?: string;
  };
  url?: string;
  article?: IOpenGraphArticle;
  unknownTags?: IOpenGraphMetaTag[];
}

export interface IOpenGraphArticle {
  section?: string;
  publishedTime?: string;
  modifiedTime?: string;
  expirationTime?: string;
  author?: string;
  publisher?: string;
  tags?: string[];
}

export interface ITwitterTags {
  site?: {
    url?: string;
    id?: string;
  };
  title?: string;
  description?: string;
  image?: {
    url?: string;
    alt?: string;
  };
  creator?: string;
  card?: string;
  url?: string;
  domain?: string;

  unknownTags?: ITwitterMetaTag[];
}

export interface IHTTPEquiv {
  known?: IHTTPEquivTag[];
  unknown?: IHTTPEquivTag[];
}

export interface IHTTPEquivTag {
  httpEquiv?: string;
  content?: string;
  unknownAttributes?: Map< string, IMaybe< IOneOrMany< string > > >;
}

export interface IMetaTag {
  name: IKnownMetaName;
  content?: string;
  unknownAttributes?: Map< string, IMaybe< IOneOrMany< string > > >;
}

export interface IOpenGraphMetaTag {
  name?: string;
  property?: string;
  content?: string;
  unknownAttributes?: Map< string, IMaybe< IOneOrMany< string > > >;
}

export interface ITwitterMetaTag {
  name?: string;
  content?: string;
  unknownAttributes?: Map< string, IMaybe< IOneOrMany< string > > >;
}

export interface IMiscellaneousMeta {
  title?: IOneOrMany< string >;
  fediverseCreator?: IOneOrMany< string >;
  bubblesFediverse?: IOneOrMany< string >;
  revisitAfter?: IOneOrMany< string >;
}

export interface ILinks {
  known?: IElementAttributeMapping[] 
  unknown?: IElementAttributeMapping[]
  invalid?: IElementAttributeMapping[]
}

export interface IUnknownMetaTag
  extends Map< string, undefined | string | string[] > {}

export interface IInvalidMetaTag
  extends Map< string, undefined | string | string[] > {}
