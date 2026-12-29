/**
 * https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/link#attributes
 */
export interface IBaseLinkElement {
  as?: string
  blocking?: "render" | string | string[]
  crossorigin?: "anonymous" | "use-credentials"
  disabled?: boolean
  fetchpriority?: "high" | "low" | "auto"
  href?: string
  hreflang?: string
  imagesizes?: string
  imagesrcset?: string
  integrity?: string
  media?: string
  referrerpolicy?: "no-referrer" | "no-referrer-when-downgrade" | "origin" | "origin-when-cross-origin" | "same-origin" | "strict-origin" | "strict-origin-when-cross-origin" | "unsafe-url"
  rel?: string
  sizes?: string
  title?: string
  type?: string
}

export function selectLinkElements(): NodeListOf< HTMLLinkElement > {
  const linkElements = document.head.querySelectorAll( "link" );

  return linkElements;
}
