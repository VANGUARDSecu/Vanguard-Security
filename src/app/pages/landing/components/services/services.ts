import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface ServiceCard {
  tag: string;
  name: string;
  description: string;
  icon: string;
}

export interface EcosystemClient {
  badge: string;
  name: string;
  detail: string;
}

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.html',
  styleUrls: ['./services.css'],
})
export class Services {
  readonly services: ServiceCard[] = [
    {
      tag: 'SAML 2.0 · OIDC 1.0 PKCE',
      name: 'Enterprise Single Sign-On',
      description:
        'Federated authentication across every internal and SaaS app. RS256 JWKS-signed tokens with seamless 24h reactivation ensure passwords never leave your perimeter.',
      icon: 'shield',
    },
    {
      tag: 'PUSH · NUMBER MATCHING · TOTP',
      name: 'Phishing-Resistant MFA',
      description:
        'Stop MFA fatigue attacks with out-of-band push approvals, 2-digit number matching, RFC 6238 TOTP codes, and hardware FIDO2 / WebAuthn passkeys.',
      icon: 'lock',
    },
    {
      tag: 'AES-256-GCM · ZERO-KNOWLEDGE',
      name: 'Encrypted Credential Vault',
      description:
        'Client-side AES-256-GCM encryption protects personal and shared credentials with browser autofill — Vanguard servers never see plaintext secrets.',
      icon: 'database',
    },
    {
      tag: 'CLOUD LDAPS · RADIUS 802.1X',
      name: 'Network & Legacy Gateways',
      description:
        'Bind VPNs, enterprise Wi-Fi access points, firewalls, and NAS appliances directly to Vanguard over Cloud LDAPS (636) and RADIUS (1812) with no local AD.',
      icon: 'server',
    },
    {
      tag: 'IMMUTABLE LEDGER · CSV / SIEM',
      name: 'Forensic Audit & Killswitch',
      description:
        'Every login, MFA decision, and admin change is logged in real time with CSV export and a 1-click Global Killswitch for instant session revocation.',
      icon: 'file',
    },
    {
      tag: 'MULTI-TENANT RLS GOVERNANCE',
      name: 'Directory & Access Governance',
      description:
        'Provision employees, assign apps by User Group matrices, approve access requests in real time, and enforce database-layer row-level security.',
      icon: 'monitor',
    },
  ];

  readonly ecosystemClients: EcosystemClient[] = [
    {
      badge: 'WEB CONSOLE',
      name: 'Angular Zero-Trust Portal',
      detail: 'Directory, App SSO, Billing, Vault & Audit Logs',
    },
    {
      badge: 'MOBILE APP',
      name: 'Vanguard Authenticator',
      detail: '1-Tap Push MFA, Number Matching & 2FA TOTP',
    },
    {
      badge: 'EXTENSION',
      name: 'Browser Autofill Guard',
      detail: 'Zero-Knowledge Autofill & Real-Time Vault Sync',
    },
    {
      badge: 'INFRASTRUCTURE',
      name: 'Cloud LDAP & RADIUS',
      detail: 'VPN, Wi-Fi 802.1X & On-Prem Legacy Bind',
    },
  ];
}
