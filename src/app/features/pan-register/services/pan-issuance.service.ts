import { Injectable } from '@angular/core';
import type { IssuedPanCard, PanRegisterFormValue } from '../models/pan-register.model';

@Injectable({ providedIn: 'root' })
export class PanIssuanceService {
  issue(form: PanRegisterFormValue): IssuedPanCard {
    const fullName = [form.firstName, form.middleName, form.lastName]
      .map((part) => part.trim())
      .filter(Boolean)
      .join(' ');

    return {
      panNumber: this.generatePanNumber(form),
      fullName,
      dateOfBirth: form.dateOfBirth,
      email: form.email.trim(),
      mobile: form.mobile.trim(),
      applicationType: form.applicationType as IssuedPanCard['applicationType'],
      applicantCategory: form.applicantCategory as IssuedPanCard['applicantCategory'],
      citizenOfIndia: form.citizenOfIndia === 'yes',
      issuedAt: new Date().toISOString(),
      acknowledgementNumber: this.generateAcknowledgement(form),
    };
  }

  private generatePanNumber(form: PanRegisterFormValue): string {
    const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const seed = `${form.lastName}${form.firstName}${form.dateOfBirth}${form.email}${Date.now()}`;
    let hash = 0;
    for (let i = 0; i < seed.length; i++) {
      hash = (hash << 5) - hash + seed.charCodeAt(i);
      hash |= 0;
    }

    const alpha = (offset: number) => letters[Math.abs((hash >> offset) % 26)];
    const digits = String(Math.abs(hash) % 10000).padStart(4, '0');
    return `${alpha(0)}${alpha(4)}${alpha(8)}${alpha(12)}${alpha(16)}${digits}${alpha(20)}`;
  }

  private generateAcknowledgement(form: PanRegisterFormValue): string {
    const stamp = Date.now().toString(36).toUpperCase();
    const suffix = form.mobile.slice(-4) || '0000';
    return `PAN${stamp}${suffix}`.slice(0, 16);
  }
}
