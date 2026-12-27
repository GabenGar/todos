export function selectLinkElements(): NodeListOf< HTMLLinkElement > {
  const linkElements = document.head.querySelectorAll( "link" );

  return linkElements;
}
