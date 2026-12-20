import { mergeSets } from "@repo/ui/sets";
import { baseKnownKeys, type IValidJSONLD } from "../types";

export interface IOrganizationJSONLD extends IValidJSONLD {
  "@type": "Organization";
  name?: string;
  alternateName?: string;
  legalName?: string;
  slogan?: string;
  url?: string;
  logo?: string | IOrganizationLogo;
  description?: string;
  sameAs?: string[];
  foundingDate?: string;
  founder?: IOrganizationFounder[];
  address?: IOrganizationAddress;
  contactPoint?: IOrganizationContactPoint[];
}

interface IOrganizationLogo {
  "@type": string;
  "@id"?: string;
  url?: string;
  contentUrl?: string;
  width?: number;
  height?: number;
  caption?: string;
}

interface IOrganizationFounder {
  "@type": string;
  "@id"?: string;
  name?: string;
  jobTitle?: string;
  url?: string;
  sameAs?: string[];
}

interface IOrganizationAddress {
  "@type": string;
  streetAddress?: string;
  addressLocality?: string;
  postalCode?: string;
  addressCountry?: string;
}

interface IOrganizationContactPoint {
  "@type": string;
  contactType?: string;
  url?: string;
  availableLanguage?: string[];
  email?: string;
}

export const organizationKeys = mergeSets(
  baseKnownKeys,
  new Set< keyof IOrganizationJSONLD >( [
    "name",
    "alternateName",
    "legalName",
    "slogan",
    "url",
    "logo",
    "sameAs",
    "description",
    "address",
    "contactPoint",
    "founder",
    "foundingDate",
  ] ),
);
