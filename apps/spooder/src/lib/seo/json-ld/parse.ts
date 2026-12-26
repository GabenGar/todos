import { collectUnknownObjectKeys } from "@repo/ui/objects";
import { SpooderError } from "#lib/errors";
import { isGraphJSONLD } from "./json-ld";
import type { IJSONLD, IKnownJSONLD } from "./types";
import { articlePageKeys } from "./types/article";
import { blogPostingKeys } from "./types/blog-posting";
import { breadcrumbListKeys } from "./types/breadcrumb-list";
import { faqPageKeys } from "./types/faq-page";
import { organizationKeys } from "./types/organization";
import { personKeys } from "./types/person";
import { productKeys } from "./types/product";
import { profilePageKeys } from "./types/profile-page";
import { softwareApplicationKeys } from "./types/software-application";
import { techArticleKeys } from "./types/tech-article";
import { videoObjectKeys } from "./types/video-object";
import { webPageKeys } from "./types/web-page";
import { websiteKeys } from "./types/web-site";

export function parseKnownJSONLD( input: IKnownJSONLD ): IJSONLD {
  if ( isGraphJSONLD( input ) ) {
    return input;
  }

  const type = input[ "@type" ];

  let unknownKeys: IJSONLD[ "unknownKeys" ];
  switch ( type ) {
    case "Organization": {
      unknownKeys = collectUnknownObjectKeys( input, organizationKeys );
      break;
    }

    case "SoftwareApplication": {
      unknownKeys = collectUnknownObjectKeys( input, softwareApplicationKeys );
      break;
    }

    case "FAQPage": {
      unknownKeys = collectUnknownObjectKeys( input, faqPageKeys );
      break;
    }

    case "WebSite": {
      unknownKeys = collectUnknownObjectKeys( input, websiteKeys );
      break;
    }

    case "ProfilePage": {
      unknownKeys = collectUnknownObjectKeys( input, profilePageKeys );
      break;
    }

    case "Article": {
      unknownKeys = collectUnknownObjectKeys( input, articlePageKeys );
      break;
    }

    case "WebPage": {
      unknownKeys = collectUnknownObjectKeys( input, webPageKeys );
      break;
    }

    case "VideoObject": {
      unknownKeys = collectUnknownObjectKeys( input, videoObjectKeys );
      break;
    }

    case "BlogPosting": {
      unknownKeys = collectUnknownObjectKeys( input, blogPostingKeys );
      break;
    }

    case "Person": {
      unknownKeys = collectUnknownObjectKeys( input, personKeys );
      break;
    }

    case "BreadcrumbList": {
      unknownKeys = collectUnknownObjectKeys( input, breadcrumbListKeys );
      break;
    }

    case "Product": {
      unknownKeys = collectUnknownObjectKeys( input, productKeys );
      break;
    }

    case "TechArticle": {
      unknownKeys = collectUnknownObjectKeys( input, techArticleKeys );
      break;
    }

    default: {
      throw new SpooderError(
        `Unknown JSON-LD type "${ type satisfies never }"`,
      );
    }
  }

  return ! unknownKeys ? input : { ...input, unknownKeys };
}
