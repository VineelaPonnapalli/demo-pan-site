import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { HEADER_NAV_LINKS } from '../../core/data/portal-links.data';
import { LanguageService } from '../../core/services/language.service';
import { ExternalLinkComponent } from '../../shared/components/external-link/external-link';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive, ExternalLinkComponent],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class HeaderComponent {
  protected readonly language = inject(LanguageService);
  protected readonly navLinks = HEADER_NAV_LINKS;
}
