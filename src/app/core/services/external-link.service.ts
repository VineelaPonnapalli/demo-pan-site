import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { EXTERNAL_LINK_PATHS, ExternalLinkKey } from '../config/external-link-keys';

export type ResolvedExternalLink =
  | { mode: 'internal'; routerLink: string[]; fragment?: string }
  | { mode: 'service'; href: string }
  | { mode: 'placeholder'; href: '#' };

@Injectable({ providedIn: 'root' })
export class ExternalLinkService {
  private readonly redirectBase = '/go';

  resolve(linkKey: ExternalLinkKey, fragment?: string): ResolvedExternalLink {
    const baseUrl = environment.serviceUrl?.trim();

    if (baseUrl) {
      const path = EXTERNAL_LINK_PATHS[linkKey];
      const href = `${baseUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
      return { mode: 'service', href: fragment ? `${href}#${fragment}` : href };
    }

    return {
      mode: 'internal',
      routerLink: [this.redirectBase, linkKey],
      fragment,
    };
  }

  labelForKey(linkKey: ExternalLinkKey): string {
    return linkKey.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());
  }
}
