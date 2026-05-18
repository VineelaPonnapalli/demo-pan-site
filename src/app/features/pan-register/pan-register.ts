import { Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../core/services/language.service';
import { PanCardDisplayComponent } from './components/pan-card-display/pan-card-display';
import { APPLICANT_CATEGORIES, PAN_APPLICATION_TYPES } from './data/pan-register.options';
import type { IssuedPanCard, PanRegisterFormValue } from './models/pan-register.model';
import { PanIssuanceService } from './services/pan-issuance.service';

@Component({
  selector: 'app-pan-register',
  imports: [ReactiveFormsModule, RouterLink, PanCardDisplayComponent],
  templateUrl: './pan-register.html',
  styleUrl: './pan-register.css',
})
export class PanRegisterComponent {
  private readonly fb = inject(FormBuilder);
  private readonly issuance = inject(PanIssuanceService);
  protected readonly language = inject(LanguageService);

  protected readonly registerText = computed(() => this.language.translations().panRegister);
  protected readonly applicationTypes = PAN_APPLICATION_TYPES;
  protected readonly applicantCategories = APPLICANT_CATEGORIES;

  protected readonly issuedCard = signal<IssuedPanCard | null>(null);
  protected readonly submitted = signal(false);

  protected readonly form = this.fb.nonNullable.group({
    applicationType: ['', Validators.required],
    applicantCategory: ['', Validators.required],
    firstName: ['', [Validators.required, Validators.maxLength(50)]],
    middleName: ['', Validators.maxLength(50)],
    lastName: ['', [Validators.required, Validators.maxLength(50)]],
    dateOfBirth: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    mobile: ['', [Validators.required, Validators.pattern(/^[6-9]\d{9}$/)]],
    citizenOfIndia: ['', Validators.required],
    consent: [false, Validators.requiredTrue],
  });

  protected readonly cardLabels = computed(() => {
    const labels = this.registerText().card;
    return {
      cardTitle: labels.title,
      incomeTaxLabel: labels.department,
      panLabel: labels.pan,
      nameLabel: labels.name,
      dobLabel: labels.dob,
      emailLabel: labels.email,
      mobileLabel: labels.mobile,
      ackLabel: labels.acknowledgement,
      issuedLabel: labels.issued,
      demoNote: labels.demoNote,
    };
  });

  protected applicationTypeLabel(id: string): string {
    return this.registerText().applicationTypes[id] ?? id;
  }

  protected categoryLabel(id: string): string {
    return this.registerText().categories[id] ?? id;
  }

  protected fieldError(field: keyof typeof this.form.controls): string | null {
    const control = this.form.controls[field];
    if (!this.submitted() || !control.invalid) {
      return null;
    }
    if (control.errors?.['required'] || control.errors?.['requiredTrue']) {
      return this.registerText().errors.required;
    }
    if (control.errors?.['email']) {
      return this.registerText().errors.email;
    }
    if (control.errors?.['pattern']) {
      return this.registerText().errors.mobile;
    }
    return this.registerText().errors.required;
  }

  protected onSubmit(): void {
    this.submitted.set(true);
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const card = this.issuance.issue(this.form.getRawValue() as PanRegisterFormValue);
    this.issuedCard.set(card);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected onReset(): void {
    this.form.reset({
      applicationType: '',
      applicantCategory: '',
      firstName: '',
      middleName: '',
      lastName: '',
      dateOfBirth: '',
      email: '',
      mobile: '',
      citizenOfIndia: '',
      consent: false,
    });
    this.submitted.set(false);
    this.issuedCard.set(null);
  }

  protected startAnother(): void {
    this.onReset();
  }

  protected printCard(): void {
    window.print();
  }
}
