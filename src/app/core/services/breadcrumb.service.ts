import { effect, Injectable, inject, signal } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { LanguageService } from './language.service';

export interface BreadcrumbItem {
  label: string;
  url: string | null;
}

@Injectable({ providedIn: 'root' })
export class BreadcrumbService {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly language = inject(LanguageService);

  readonly items = signal<BreadcrumbItem[]>([]);

  constructor() {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => this.refresh());

    effect(() => {
      this.language.translations();
      this.refresh();
    });
  }

  private refresh(): void {
    this.items.set(this.buildTrail(this.route.root));
  }

  private buildTrail(route: ActivatedRoute): BreadcrumbItem[] {
    const trail: BreadcrumbItem[] = [];
    const breadcrumbLabels = this.language.translations().breadcrumb;

    const walk = (node: ActivatedRoute, url = ''): void => {
      for (const child of node.children) {
        const snapshot = child.snapshot;
        if (!snapshot) {
          continue;
        }

        const segment = snapshot.url.map((s) => s.path).join('/');
        const nextUrl = segment ? `${url}/${segment}`.replace(/\/+/g, '/') : url;
        const breadcrumbKey = snapshot.data['breadcrumbKey'] as keyof typeof breadcrumbLabels | undefined;
        const label = breadcrumbKey ? breadcrumbLabels[breadcrumbKey] : undefined;

        if (label) {
          const hasDeeperBreadcrumb = child.children.some(
            (c) => c.snapshot?.data?.['breadcrumbKey'] !== undefined,
          );

          trail.push({
            label,
            url: hasDeeperBreadcrumb ? (nextUrl || '/') : null,
          });
        }

        walk(child, nextUrl);
      }
    };

    walk(route);
    return trail;
  }
}
