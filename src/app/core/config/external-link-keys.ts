/** Relative paths appended to environment.serviceUrl when configured. */
export const EXTERNAL_LINK_PATHS = {
  incomeTaxHome: '/portal',
  panOverview: '/pan',
  applyForPanService: '/tax-services/apply-for-pan',
  howToApplyPan: '/help/how-to-apply-for-pan',
  accessibility: '/accessibility/statements',
  screenReader: '/accessibility/features',
  proteanApply: '/services/pan/apply/protean',
  proteanTrack: '/services/pan/track/protean',
  proteanPanCenters: '/services/pan/centers/protean',
  proteanPortal: '/services/pan/protean',
  utiApply: '/services/pan/apply/uti',
  utiTrack: '/services/pan/track/uti',
  utiBranchLocator: '/services/pan/centers/uti',
  instantEPan: '/services/pan/instant-epan',
  trackPanProviderA: '/services/pan/track/provider-a',
  trackPanProviderB: '/services/pan/track/provider-b',
  panFormChanges: '/forms/pan-changes',
} as const;

export type ExternalLinkKey = keyof typeof EXTERNAL_LINK_PATHS;
