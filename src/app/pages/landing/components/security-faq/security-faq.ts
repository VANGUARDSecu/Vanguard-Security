import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

@Component({
  selector: 'app-security-faq',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './security-faq.html',
  styleUrls: ['./security-faq.css'],
})
export class SecurityFaq {
  readonly openId = signal<string | null>('mfa-methods');

  readonly faqs: FaqItem[] = [
    {
      id: 'mfa-methods',
      question: 'Which Multi-Factor Authentication methods does Vanguard Security support?',
      answer:
        'Vanguard supports Mobile Push MFA with anti-fatigue Number Matching, RFC 6238 TOTP authenticator codes (SHA-1/256/512), WebAuthn / FIDO2 hardware passkeys, Email OTP fallback, and single-use cryptographic recovery codes.',
    },
    {
      id: 'zero-knowledge-vault',
      question: 'Can Vanguard Security read my stored Personal Vault credentials?',
      answer:
        'No. Personal Vault items are encrypted client-side using AES-256-GCM before leaving your browser or mobile device. Our servers only store ciphertext and metadata, enforcing strict zero-knowledge privacy.',
    },
    {
      id: 'sso-reactivation',
      question: 'How does 1-day SSO session reactivation work for connected applications?',
      answer:
        'Connected web and mobile applications leverage OIDC 1.0 + PKCE with RS256 JWKS verification. After the 24-hour quick-login shortcut expires, users receive an instant reactivation notice and renew their session via fresh MFA without ever disconnecting or re-configuring the app.',
    },
    {
      id: 'billing-tiers',
      question: 'Can I switch between Free, Personal Pro, Business Pro, and Enterprise plans?',
      answer:
        'Yes. You can start free with zero credit card required and upgrade anytime via PayMongo checkout (supporting USD and PHP pricing). Downgrading preserves paid-cycle credits automatically until your current billing period ends.',
    },
    {
      id: 'legacy-gateways',
      question: 'Does Vanguard work with legacy Wi-Fi, VPNs, and on-premise directories?',
      answer:
        'Enterprise Zero-Trust includes Cloud LDAPS (Port 636) and Cloud RADIUS 802.1X (Port 1812) gateways so firewalls, VPN concentrators, NAS devices, and enterprise Wi-Fi authenticate directly against your central Vanguard directory.',
    },
    {
      id: 'killswitch',
      question: 'What happens if an employee device is lost or compromised?',
      answer:
        'Company administrators can trigger Emergency Session Revocation or the Tenant-Wide Global Killswitch to terminate active OIDC sessions, push grants, and connected app access immediately while preserving a full forensic audit trail.',
    },
  ];

  toggle(id: string): void {
    this.openId.update((current) => (current === id ? null : id));
  }
}
