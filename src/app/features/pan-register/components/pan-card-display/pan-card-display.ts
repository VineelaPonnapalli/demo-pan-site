import { DatePipe } from '@angular/common';
import { Component, input } from '@angular/core';
import type { IssuedPanCard } from '../../models/pan-register.model';

@Component({
  selector: 'app-pan-card-display',
  imports: [DatePipe],
  templateUrl: './pan-card-display.html',
  styleUrl: './pan-card-display.css',
})
export class PanCardDisplayComponent {
  readonly card = input.required<IssuedPanCard>();
  readonly labels = input.required<{
    cardTitle: string;
    incomeTaxLabel: string;
    panLabel: string;
    nameLabel: string;
    dobLabel: string;
    emailLabel: string;
    mobileLabel: string;
    ackLabel: string;
    issuedLabel: string;
    demoNote: string;
  }>();
}
