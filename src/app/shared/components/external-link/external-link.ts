import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ExternalLinkKey } from '../../../core/config/external-link-keys';
import { ExternalLinkService } from '../../../core/services/external-link.service';

@Component({
  selector: 'app-external-link',
  imports: [RouterLink],
  templateUrl: './external-link.html',
})
export class ExternalLinkComponent {
  private readonly externalLinks = inject(ExternalLinkService);

  readonly linkKey = input.required<ExternalLinkKey>();
  readonly ariaLabel = input<string>();
  readonly linkClass = input<string>('');
  readonly openInNewTab = input(true);

  protected readonly resolved = computed(() => this.externalLinks.resolve(this.linkKey()));
}
