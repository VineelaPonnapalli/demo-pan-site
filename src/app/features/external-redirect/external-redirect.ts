import { Component, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EXTERNAL_LINK_PATHS, ExternalLinkKey } from '../../core/config/external-link-keys';
import { ExternalLinkService } from '../../core/services/external-link.service';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-external-redirect',
  imports: [RouterLink],
  templateUrl: './external-redirect.html',
  styleUrl: './external-redirect.css',
})
export class ExternalRedirectComponent {
  private readonly externalLinks = inject(ExternalLinkService);
  protected readonly language = inject(LanguageService);

  readonly linkKey = input.required<ExternalLinkKey>();

  protected readonly page = computed(() => this.language.translations().externalRedirect);

  protected readonly servicePath = computed(() => EXTERNAL_LINK_PATHS[this.linkKey()]);

  protected readonly displayName = computed(() => this.externalLinks.labelForKey(this.linkKey()));
}
