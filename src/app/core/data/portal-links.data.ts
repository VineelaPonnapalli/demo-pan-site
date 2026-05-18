import type { ExternalLinkKey } from '../config/external-link-keys';

export type NavKey = 'home' | 'panServices' | 'itdPan' | 'help';

export interface PortalNavLink {
  navKey: NavKey;
  external: boolean;
  path?: string;
  fragment?: string;
  linkKey?: ExternalLinkKey;
  exact?: boolean;
}

export const HEADER_NAV_LINKS: readonly PortalNavLink[] = [
  { navKey: 'home', external: false, path: '/', exact: true },
  { navKey: 'panServices', external: false, path: '/', fragment: 'pan-services' },
  { navKey: 'itdPan', external: true, linkKey: 'panOverview' },
  { navKey: 'help', external: true, linkKey: 'howToApplyPan' },
];

export type FooterAccessibilityLinkKey = 'skipToMain' | 'accessibility' | 'screenReader';

export type FooterLinkKey = FooterAccessibilityLinkKey;

export interface FooterAccessibilityLinkConfig {
  linkKey: FooterAccessibilityLinkKey;
  external: boolean;
  hash?: string;
  path?: string;
  fragment?: string;
}

export const FOOTER_ACCESSIBILITY_LINKS: readonly FooterAccessibilityLinkConfig[] = [
  { linkKey: 'skipToMain', external: false, hash: '#main-content' },
  { linkKey: 'accessibility', external: false, path: '/accessibility' },
  { linkKey: 'screenReader', external: false, path: '/accessibility', fragment: 'screen-reader' },
];
