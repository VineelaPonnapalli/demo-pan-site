/** Barrel export for app-wide singletons (services, guards, interceptors). */
export { BreadcrumbService } from './services/breadcrumb.service';
export type { BreadcrumbItem } from './services/breadcrumb.service';
export { LanguageService } from './services/language.service';
export type { PortalLanguage } from './services/language.service';
export { ExternalLinkService } from './services/external-link.service';
export type { ResolvedExternalLink } from './services/external-link.service';
export { FOOTER_ACCESSIBILITY_LINKS, HEADER_NAV_LINKS } from './data/portal-links.data';
export type {
  FooterAccessibilityLinkConfig,
  FooterAccessibilityLinkKey,
  FooterLinkKey,
  NavKey,
  PortalNavLink,
} from './data/portal-links.data';
export { EXTERNAL_LINK_PATHS } from './config/external-link-keys';
export type { ExternalLinkKey } from './config/external-link-keys';
