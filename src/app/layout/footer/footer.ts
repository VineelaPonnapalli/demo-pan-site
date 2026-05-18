import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FOOTER_ACCESSIBILITY_LINKS, FooterAccessibilityLinkKey } from '../../core/data/portal-links.data';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class FooterComponent {
  protected readonly language = inject(LanguageService);
  protected readonly lastUpdated = '15 May 2026';
  protected readonly accessibilityLinks = FOOTER_ACCESSIBILITY_LINKS;

  protected skipToMain(event: Event): void {
    event.preventDefault();
    const main = document.getElementById('main-content');
    if (!main) {
      return;
    }
    main.focus({ preventScroll: true });
    main.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  protected linkLabel(linkKey: FooterAccessibilityLinkKey): string {
    const footer = this.language.translations().footer;
    switch (linkKey) {
      case 'skipToMain':
        return footer.skipToMain;
      case 'accessibility':
        return footer.accessibilityStatement;
      case 'screenReader':
        return footer.screenReader;
      default:
        return '';
    }
  }

  protected linkAria(linkKey: FooterAccessibilityLinkKey): string {
    const aria = this.language.translations().footer.linkAria;
    if (linkKey === 'accessibility') {
      return aria.accessibility;
    }
    if (linkKey === 'screenReader') {
      return aria.screenReader;
    }
    return this.language.translations().footer.skipToMain;
  }
}
