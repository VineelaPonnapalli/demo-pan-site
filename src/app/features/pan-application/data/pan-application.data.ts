import type { ExternalLinkKey } from '../../../core/config/external-link-keys';

export const PAN_QUICK_LINK_CONFIG = [
  { id: 'instant-epan', linkKey: 'instantEPan' as ExternalLinkKey },
  { id: 'track-protean', linkKey: 'proteanTrack' as ExternalLinkKey },
  { id: 'track-uti', linkKey: 'utiTrack' as ExternalLinkKey },
  { id: 'track-provider-a', linkKey: 'trackPanProviderA' as ExternalLinkKey },
  { id: 'track-provider-b', linkKey: 'trackPanProviderB' as ExternalLinkKey },
  { id: 'pan-form', linkKey: 'panFormChanges' as ExternalLinkKey },
  { id: 'protean-centers', linkKey: 'proteanPanCenters' as ExternalLinkKey },
  { id: 'uti-centers', linkKey: 'utiBranchLocator' as ExternalLinkKey },
] as const;

export const PAN_FEE_AMOUNTS = [
  { id: 'fee-india', displayAmount: '₹91' },
  { id: 'fee-foreign', displayAmount: '₹862' },
] as const;
