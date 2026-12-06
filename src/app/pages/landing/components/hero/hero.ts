import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

export type MfaPreviewState = 'pending' | 'approved' | 'denied';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrls: ['./hero.css'],
})
export class Hero {
  readonly protocols = ['OIDC 1.0 + PKCE', 'SAML 2.0', 'PUSH MFA', 'TOTP', 'WEBAUTHN', 'CLOUD LDAP', 'RADIUS'];

  readonly highlights = [
    { value: '99.99%', label: 'Auth Uptime SLA' },
    { value: '<150ms', label: 'RS256 Token Signing' },
    { value: 'AES-256', label: 'Zero-Knowledge Vault' },
  ];

  readonly previewState = signal<MfaPreviewState>('pending');
  readonly challengeCode = '42';

  constructor(private router: Router) {}

  navigateTo(path: string, queryParams?: Record<string, string>): void {
    void this.router.navigate([path], queryParams ? { queryParams } : undefined);
  }

  scrollToSection(sectionId: string, event: Event): void {
    event.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  }

  scrollToServices(event: Event): void {
    this.scrollToSection('services', event);
  }

  approvePreview(): void {
    this.previewState.set('approved');
  }

  denyPreview(): void {
    this.previewState.set('denied');
  }

  resetPreview(): void {
    this.previewState.set('pending');
  }
}
