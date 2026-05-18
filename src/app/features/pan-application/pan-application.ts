import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { PAN_FEE_AMOUNTS, PAN_QUICK_LINK_CONFIG } from './data/pan-application.data';
import { LanguageService } from '../../core/services/language.service';
import { ExternalLinkComponent } from '../../shared/components/external-link/external-link';

@Component({
  selector: 'app-pan-application',
  imports: [RouterLink, ExternalLinkComponent],
  templateUrl: './pan-application.html',
  styleUrl: './pan-application.css',
})
export class PanApplicationComponent {
  protected readonly language = inject(LanguageService);

  protected readonly pan = computed(() => this.language.translations().pan);

  protected readonly proteanService = computed(() => ({
    internalPath: '/apply/pan' as const,
    ...this.language.translations().pan.services['protean'],
  }));

  protected readonly quickLinks = computed(() =>
    PAN_QUICK_LINK_CONFIG.map(({ id, linkKey }) => ({
      id,
      linkKey,
      ...this.language.translations().pan.quickLinks[id],
    })),
  );

  protected readonly feeStructures = computed(() =>
    PAN_FEE_AMOUNTS.map((fee) => ({
      ...fee,
      ...this.language.translations().pan.fees.find((f) => f.id === fee.id)!,
    })),
  );

  protected readonly expandedStepId = signal<string | null>('step-1');

  protected isStepExpanded(stepId: string): boolean {
    return this.expandedStepId() === stepId;
  }

  protected toggleStep(stepId: string): void {
    this.expandedStepId.update((current) => (current === stepId ? null : stepId));
  }

  protected panelId(stepId: string): string {
    return `ekyc-panel-${stepId}`;
  }

  protected headingId(stepId: string): string {
    return `ekyc-heading-${stepId}`;
  }
}
