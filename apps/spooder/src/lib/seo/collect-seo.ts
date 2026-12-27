import { parseString } from "@repo/ui/strings";
import type { IElementType, IMaybe, IOneOrMany } from "@repo/ui/types";
import { collectUnknownElementAttributes, selectMetaElements } from "#lib/dom";
import {
  collectOpenGraphElement,
  type IKnownMetaName,
  type IMetaTag,
  type ISEO,
  type IUnknownMetaTag,
  isOpenGraphElement,
} from "#lib/seo";
import { collectHTTPEquivElement, isHTTPEquivElement } from "./http-equiv";
import { collectJSONLD } from "./json-ld/json-ld";
import { collectLinks } from "./links";
import {
  collectMiscellaneousElement,
  isMiscellaneousElement,
} from "./miscellaneous";
import { collectTwitterElement, isTwitterElement } from "./twitter";

interface IResult {
  seo: ISEO;
  errors?: Error[];
}

export async function collectSEO(): Promise< IResult > {
  const errors: Error[] = [];
  const title = collectTitle( errors );
  const { known, unknown, invalid } = selectMetaElements();
  const charSet = collectCharset( known );
  const unknownMetaTags = collectUnknownMetaTags( unknown );
  const invalidMetaTags = collectInvalidMetaTags( invalid );
  const {
    description,
    applicationName,
    author,
    colorScheme,
    creator,
    generator,
    googlebot,
    keywords,
    publisher,
    referrer,
    responsiveEmbeddedSizing,
    robots,
    textScale,
    themeColor,
    viewport,
    openGraph,
    twitter,
    httpEquiv,
    miscellaneous,
  } = collectKnownMetaTags( known );
  const jsonLD = collectJSONLD();
  const links = collectLinks();

  const seo: ISEO = {
    charSet,
    title,
    unknownMetaTags,
    invalidMetaTags,
  };

  if ( description ) {
    seo.description = description;
  }

  if ( applicationName ) {
    seo.applicationName = applicationName;
  }

  if ( author ) {
    seo.author = author;
  }

  if ( colorScheme ) {
    seo.colorScheme = colorScheme;
  }

  if ( creator ) {
    seo.creator = creator;
  }

  if ( generator ) {
    seo.generator = generator;
  }

  if ( googlebot ) {
    seo.googlebot = googlebot;
  }

  if ( keywords ) {
    seo.keywords = keywords;
  }

  if ( publisher ) {
    seo.publisher = publisher;
  }

  if ( referrer ) {
    seo.referrer = referrer;
  }

  if ( responsiveEmbeddedSizing ) {
    seo.responsiveEmbeddedSizing = responsiveEmbeddedSizing;
  }

  if ( robots ) {
    seo.robots = robots;
  }

  if ( textScale ) {
    seo.textScale = textScale;
  }

  if ( themeColor ) {
    seo.themeColor = themeColor;
  }

  if ( viewport ) {
    seo.viewport = viewport;
  }

  if ( httpEquiv ) {
    seo.httpEquiv = httpEquiv;
  }

  if ( openGraph ) {
    seo.openGraph = openGraph;
  }

  if ( twitter ) {
    seo.twitter = twitter;
  }

  if ( jsonLD ) {
    seo.jsonLD = jsonLD;
  }

  if ( miscellaneous ) {
    seo.miscellaneous = miscellaneous;
  }

  if ( links ) {
    seo.links = links;
  }

  const result: IResult = {
    seo,
  };

  if ( errors.length !== 0 ) {
    result.errors = errors;
  }

  return result;
}

function collectCharset(
  elements: HTMLMetaElement[],
): IMaybe< IOneOrMany< string > > {
  let result: IMaybe< IOneOrMany< string > > = undefined;

  for ( const element of elements ) {
    if ( ! element.hasAttribute( "charset" ) ) {
      continue;
    }

    // biome-ignore lint/style/noNonNullAssertion: blah
    const charSet = element.getAttribute( "charset" )!;

    if ( ! result ) {
      result = charSet;
      continue;
    }

    if ( Array.isArray( result ) ) {
      result.push( charSet );
      continue;
    }

    result = [ result, charSet ];
  }

  return result;
}

function collectTitle( errors: Error[] ): ISEO[ "title" ] {
  // exclude <title> descendats of <svg> elements
  // since they have a different semantic meaning
  const elements = document.querySelectorAll( "title:not(svg title)" );
  const count = elements.length;

  if ( count === 0 ) {
    errors.push( new Error( "Failed to find a single <title> element." ) );

    return;
  } else if ( count === 1 ) {
    const title = parseString( elements[ 0 ].textContent );

    return title;
  } else {
    const titles: string[] = [];

    for ( const element of elements ) {
      const title = parseString( element.textContent );

      if ( title ) {
        titles.push( title );
      }
    }

    return titles;
  }
}

function collectUnknownMetaTags( elements: HTMLMetaElement[] ) {
  const unknownMetaTags = elements.map< IUnknownMetaTag >( ( element ) => {
    const metaTag: IUnknownMetaTag = new Map();

    for ( const attribute of element.attributes ) {
      const name = attribute.name;
      const value = parseString( attribute.value );

      if ( ! value ) {
        continue;
      }

      if ( ! metaTag.has( name ) ) {
        metaTag.set( name, value );
        continue;
      }

      // biome-ignore lint/style/noNonNullAssertion: it just works
      const currentValue = metaTag.get( name )!;

      if ( Array.isArray( currentValue ) ) {
        currentValue.push( value );
      } else {
        metaTag.set( name, [ currentValue, value ] );
      }
    }

    return metaTag;
  } );

  return unknownMetaTags;
}

function collectInvalidMetaTags( elements: HTMLMetaElement[] ) {
  const unknownMetaTags = elements.map< IUnknownMetaTag >( ( element ) => {
    const metaTag: IUnknownMetaTag = new Map();

    for ( const attribute of element.attributes ) {
      const name = attribute.name;
      const value = parseString( attribute.value );

      if ( ! value ) {
        continue;
      }

      if ( ! metaTag.has( name ) ) {
        metaTag.set( name, value );
        continue;
      }

      // biome-ignore lint/style/noNonNullAssertion: it just works
      const currentValue = metaTag.get( name )!;

      if ( Array.isArray( currentValue ) ) {
        currentValue.push( value );
      } else {
        metaTag.set( name, [ currentValue, value ] );
      }
    }

    return metaTag;
  } );

  return unknownMetaTags;
}

const supportedNames = new Set( [
  "description",
  "application-name",
  "author",
  "color-scheme",
  "generator",
  "keywords",
  "referrer",
  "theme-color",
  "responsive-embedded-sizing",
  "text-scale",
  "viewport",
  "creator",
  "publisher",
  "googlebot",
  "robots",
] satisfies IKnownMetaName[] );

type ISupportedName = IElementType< typeof supportedNames >;

type ISEOMeta = Omit<
  ISEO,
  | "charSet"
  | "title"
  | "unknownMetaTags"
  | "invalidMetaTags"
  | "jsonLD"
  | "links"
>;

type ISEOKey = keyof ISEOMeta;

function isSupportedName( input: unknown ): input is ISupportedName {
  return supportedNames.has( input as ISupportedName );
}

function collectKnownMetaTags( elements: HTMLMetaElement[] ): ISEOMeta {
  const result: ReturnType< typeof collectKnownMetaTags > = {};
  const openGraphPrefix = collectOpenGraphPrefix();
  const openGraph: Required< ISEO >[ "openGraph" ] = {};
  const twitter: Required< ISEO >[ "twitter" ] = {};
  const httpEquiv: Required< ISEO >[ "httpEquiv" ] = {};
  const miscellaneous: Required< ISEO >[ "miscellaneous" ] = {};

  if ( openGraphPrefix ) {
    openGraph.prefix = openGraphPrefix;
  }

  for ( const element of elements ) {
    if ( isHTTPEquivElement( element ) ) {
      collectHTTPEquivElement( httpEquiv, element );

      continue;
    }

    if ( isOpenGraphElement( element ) ) {
      collectOpenGraphElement( openGraph, element );

      continue;
    }

    if ( isTwitterElement( element ) ) {
      collectTwitterElement( twitter, element );

      continue;
    }

    if ( isMiscellaneousElement( element ) ) {
      collectMiscellaneousElement( miscellaneous, element );

      continue;
    }

    const name = element.name;

    if ( ! isSupportedName( name ) ) {
      continue;
    }

    const content = parseString( element.content );

    const metaTag: IMetaTag = {
      name,
      content,
    };
    const unknownAttributes = collectUnknownElementAttributes(
      element,
      new Set( [ "name", "content" ] ),
    );

    if ( unknownAttributes && unknownAttributes.size !== 0 ) {
      metaTag.unknownAttributes = unknownAttributes;
    }

    const lookupKey = normalizeLookupKey( name );
    const oldMeta = result[ lookupKey ];

    if ( ! oldMeta ) {
      result[ lookupKey ] = metaTag;

      continue;
    }

    if ( Array.isArray( oldMeta ) ) {
      oldMeta.push( metaTag );

      continue;
    }

    result[ lookupKey ] = [ oldMeta, metaTag ];
  }

  if ( Object.keys( httpEquiv ).length !== 0 ) {
    result.httpEquiv = httpEquiv;
  }

  if ( Object.keys( openGraph ).length !== 0 ) {
    result.openGraph = openGraph;
  }

  if ( Object.keys( twitter ).length !== 0 ) {
    result.twitter = twitter;
  }

  if ( Object.keys( miscellaneous ).length !== 0 ) {
    result.miscellaneous = miscellaneous;
  }

  return result;
}

function normalizeLookupKey(
  name: ISupportedName,
): Exclude<
  ISEOKey,
  "openGraph" | "twitter" | "jsonLD" | "httpEquiv" | "miscellaneous"
> {
  switch ( name ) {
    case "application-name": {
      return "applicationName";
    }
    case "color-scheme": {
      return "colorScheme";
    }

    case "theme-color": {
      return "themeColor";
    }

    case "responsive-embedded-sizing": {
      return "responsiveEmbeddedSizing";
    }

    case "text-scale": {
      return "textScale";
    }

    default: {
      return name;
    }
  }
}

function collectOpenGraphPrefix(): IMaybe< string > {
  const htmlElement = document.querySelector( `html[prefix]` );
  const headElement = document.querySelector( `head[prefix]` );
  const finalElement = htmlElement || headElement;

  if ( ! finalElement ) {
    return undefined;
  }

  const prefix = finalElement.getAttribute( "prefix" );

  if ( ! prefix ) {
    return undefined;
  }

  return prefix;
}
