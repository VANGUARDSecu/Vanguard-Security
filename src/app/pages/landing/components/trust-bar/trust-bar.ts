import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface TrustBadge {
  code: string;
  label: string;
  detail: string;
}

@Component({
  selector: 'app-trust-bar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './trust-bar.html',
  styleUrls: ['./trust-bar.css'],
})
export class TrustBar {
  readonly badges: TrustBadge[] = [
    { code: 'SOC 2', label: 'SOC 2 Type II Ready', detail: 'Immutable audit ledger' },
    { code: 'ISO', label: 'ISO 27001 Aligned', detail: 'Zero-trust access controls' },
    { code: 'OIDC', label: 'OIDC 1.0 + PKCE', detail: 'RS256 JWKS signed tokens' },
    { code: 'FIDO2', label: 'WebAuthn & Push MFA', detail: 'Phishing-resistant verification' },
    { code: 'AES', label: 'AES-256-GCM Vault', detail: 'Client-side zero-knowledge' },
    { code: 'RLS', label: 'Multi-Tenant RLS', detail: 'Database-level tenant isolation' },
  ];
}
