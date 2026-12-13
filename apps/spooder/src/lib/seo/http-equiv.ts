import type { IElementType } from "@repo/ui/types";
import { collectUnknownElementAttributes } from "#lib/dom";
import type { IHTTPEquiv, IHTTPEquivTag } from "./types";

/**
 * As per [MDN][1].
 *
 * [1]: https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/http-equiv#value
 */
export const knownHTTPEquivNames = new Set( [
  "content-language",
  "content-type",
  "content-security-policy",
  "default-style",
  "refresh",
  "set-cookie",
  "x-ua-compatible",
] as const );

export type IKnownHTTPEquivName = IElementType< typeof knownHTTPEquivNames >;

export function isKnownHTTPEquivName(
  input: unknown,
): input is IKnownHTTPEquivName {
  if (typeof input !== "string") {
    return false
  }

  // https headers are all over the place in terms of casing
  // so we normalize it to lower case for check to pass
  // even though """technically""" the return signature is wrong
  return knownHTTPEquivNames.has( input.toLowerCase() as IKnownHTTPEquivName );
}

export function isHTTPEquivElement(element: HTMLMetaElement): boolean {
  const name = element.getAttribute( "http-equiv" );

  return !name ? false : name.length !== 0
}

const httpEquivAttributes = new Set( [ "http-equiv", "content" ] as const );

export function collectHTTPEquivElement(
  httpEquivs: IHTTPEquiv,
  element: HTMLMetaElement,
): void {
  const httpEquiv = element.getAttribute( "http-equiv" ) ?? undefined;
  const content = element.getAttribute( "content" ) ?? undefined;
  const unknownAttributes = collectUnknownElementAttributes(
    element,
    httpEquivAttributes,
  );

  const tag: IHTTPEquivTag = {};

  if ( httpEquiv ) {
    tag.httpEquiv = httpEquiv;
  }

  if ( content ) {
    tag.content = content;
  }

  if ( unknownAttributes ) {
    tag.unknownAttributes = unknownAttributes;
  }

  if ( ! isKnownHTTPEquivName( httpEquiv ) ) {
    if ( ! httpEquivs.unknown ) {
      httpEquivs.unknown = [];
    }

    httpEquivs.unknown.push( tag );

    return;
  }

  if ( ! httpEquivs.known ) {
    httpEquivs.known = [];
  }

  httpEquivs.known.push( tag );

  return;
}
