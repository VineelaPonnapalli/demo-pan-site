import { Routes } from '@angular/router';
import type { ExternalLinkKey } from './core/config/external-link-keys';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./layout/shell/shell').then((m) => m.Shell),
    data: { breadcrumbKey: 'home' },
    children: [
      {
        path: '',
        loadComponent: () =>
          import('./features/pan-application/pan-application').then((m) => m.PanApplicationComponent),
        data: { breadcrumbKey: 'panApplication' },
      },
      {
        path: 'apply/pan',
        loadComponent: () =>
          import('./features/pan-register/pan-register').then((m) => m.PanRegisterComponent),
        data: { breadcrumbKey: 'panRegister' },
      },
      {
        path: 'accessibility',
        loadComponent: () =>
          import('./features/accessibility/accessibility').then((m) => m.AccessibilityPageComponent),
        data: { breadcrumbKey: 'accessibility' },
      },
    ],
  },
  {
    path: 'go/:linkKey',
    loadComponent: () =>
      import('./features/external-redirect/external-redirect').then((m) => m.ExternalRedirectComponent),
  },
  { path: '**', redirectTo: '' },
];

export function isExternalLinkKey(value: string): value is ExternalLinkKey {
  return typeof value === 'string' && value.length > 0;
}
