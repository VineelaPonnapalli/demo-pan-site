import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { BreadcrumbComponent } from '../breadcrumb/breadcrumb';
import { FooterComponent } from '../footer/footer';
import { HeaderComponent } from '../header/header';

@Component({
  selector: 'app-shell',
  imports: [RouterOutlet, HeaderComponent, BreadcrumbComponent, FooterComponent],
  templateUrl: './shell.html',
  styleUrl: './shell.css',
})
export class Shell {
  protected readonly language = inject(LanguageService);

  protected skipToMain(event: Event): void {
    event.preventDefault();
    const main = document.getElementById('main-content');
    if (!main) {
      return;
    }
    main.focus({ preventScroll: true });
    main.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
