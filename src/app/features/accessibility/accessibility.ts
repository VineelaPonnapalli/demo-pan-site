import { Component, computed, inject } from '@angular/core';
import { LanguageService } from '../../core/services/language.service';
import { ExternalLinkComponent } from '../../shared/components/external-link/external-link';

@Component({
  selector: 'app-accessibility',
  imports: [ExternalLinkComponent],
  templateUrl: './accessibility.html',
  styleUrl: './accessibility.css',
})
export class AccessibilityPageComponent {
  protected readonly language = inject(LanguageService);

  protected readonly page = computed(() => this.language.translations().accessibilityPage);
}
