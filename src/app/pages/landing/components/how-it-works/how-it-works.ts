import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface WorkflowStep {
  number: string;
  tag: string;
  title: string;
  description: string;
  metric: string;
}

@Component({
  selector: 'app-how-it-works',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './how-it-works.html',
  styleUrls: ['./how-it-works.css'],
})
export class HowItWorks {
  readonly steps: WorkflowStep[] = [
    {
      number: '01',
      tag: 'INTEGRATE',
      title: 'Connect Web, Mobile & Network Apps',
      description:
        'Register any OIDC 1.0 PKCE, SAML 2.0, Cloud LDAPS, or RADIUS 802.1X client in minutes. Assign apps to teams or individual users with granular zero-trust governance.',
      metric: '5-minute OIDC discovery setup',
    },
    {
      number: '02',
      tag: 'VERIFY',
      title: 'Enforce Phishing-Resistant Push MFA',
      description:
        'Every sign-in triggers 1-tap Push approval with Number Matching, TOTP 2FA, or passkey verification — issuing short-lived RS256 JWKS-signed tokens with seamless 24h reactivation.',
      metric: '<150ms token issuance',
    },
    {
      number: '03',
      tag: 'CONTROL',
      title: 'Audit Everything & Revoke Instantly',
      description:
        'Stream every login, approval, denial, and fraud report into an immutable tenant-isolated ledger. Export forensic CSV reports or trigger the Global Killswitch in one click.',
      metric: 'Instant real-time session killswitch',
    },
  ];
}
