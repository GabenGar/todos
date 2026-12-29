import type { IElementType } from "@repo/core/types";
import type { IElementAttributeMapping } from "#lib/dom";

export const knownLinkRels = new Set( [ "stylesheet" ] as const );

export type IKnownLinkRel = IElementType< typeof knownLinkRels >;

export interface ILinksMeta {
  known?: IKnownRundown;
  unknown?: IElementAttributeMapping[];
  invalid?: IElementAttributeMapping[];
}

export interface IKnownRundown {
  stylesheet?: IElementAttributeMapping[];
}

export interface IKnownLinkElement extends HTMLLinkElement {
  rel: IKnownLinkRel;
}
