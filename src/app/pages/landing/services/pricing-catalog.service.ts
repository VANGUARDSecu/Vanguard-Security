import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { environment } from '../../../../environments/environment';

export type PricingAudience = 'company' | 'individual';
export type PricingCurrency = 'USD' | 'PHP';
export type PricingPlanId = 'free' | 'personal_pro' | 'business_pro' | 'enterprise';

export interface PricingEntitlements {
  maxIntegratedApps: number;
  maxTotpAccounts: number;
  maxVaultItems: number;
  maxDirectoryEmployees: number;
  auditRetentionDays: number;
  csvAuditExport: boolean;
  pushMfaEnabled: boolean;
  adminEmployeeAppProvisioning: boolean;
  ldapRadiusGateways: boolean;
  globalKillswitch: boolean;
}

export interface PricingPlan {
  id: PricingPlanId;
  name: string;
  accountType: PricingAudience;
  priceMonthlyUsd: number;
  priceMonthlyPhp: number;
  tagline: string;
  badge?: string;
  highlighted?: boolean;
  ctaLabel: string;
  entitlements: PricingEntitlements;
  features: string[];
}

export interface ComparisonRow {
  category: string;
  feature: string;
  values: string[];
}

interface BillingPlansResponse {
  plans?: Array<Partial<PricingPlan>>;
}

export const FALLBACK_PRICING_PLANS: readonly PricingPlan[] = [
  {
    id: 'free',
    name: 'Company Free Trial',
    accountType: 'company',
    priceMonthlyUsd: 0,
    priceMonthlyPhp: 0,
    tagline: 'Evaluate Vanguard for your organization with 1 integrated application.',
    ctaLabel: 'Start Free Trial',
    entitlements: {
      maxIntegratedApps: 1,
      maxTotpAccounts: 3,
      maxVaultItems: 5,
      maxDirectoryEmployees: 3,
      auditRetentionDays: 1,
      csvAuditExport: false,
      pushMfaEnabled: false,
      adminEmployeeAppProvisioning: true,
      ldapRadiusGateways: false,
      globalKillswitch: false,
    },
    features: [
      'Max 1 integrated company application (Admin & Tenant Members)',
      'Up to 3 3rd-party 2FA Authenticator accounts per member',
      'Up to 3 directory employees',
      '24-hour movement audit trail',
      'Basic employee application assignment',
    ],
  },
  {
    id: 'business_pro',
    name: 'Business Pro',
    accountType: 'company',
    priceMonthlyUsd: 29,
    priceMonthlyPhp: 1690,
    tagline: 'Unlimited application integrations, Push MFA & employee movement CSV exports.',
    badge: 'Most Popular',
    highlighted: true,
    ctaLabel: 'Choose Business Pro',
    entitlements: {
      maxIntegratedApps: -1,
      maxTotpAccounts: -1,
      maxVaultItems: -1,
      maxDirectoryEmployees: 50,
      auditRetentionDays: 30,
      csvAuditExport: true,
      pushMfaEnabled: true,
      adminEmployeeAppProvisioning: true,
      ldapRadiusGateways: false,
      globalKillswitch: true,
    },
    features: [
      'Unlimited integrated SSO, OIDC, SAML & Autofill applications',
      'Unlimited 2FA Authenticator accounts across all tenant members',
      'Up to 50 directory employees & User Group matrices',
      'Mobile Push MFA with Number Matching',
      '30-day full employee movement audit trail + CSV export',
      'Emergency Session Revocation & Global Killswitch',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise Zero-Trust',
    accountType: 'company',
    priceMonthlyUsd: 79,
    priceMonthlyPhp: 4590,
    tagline: 'Unlimited employees, 365-day SIEM forensics & Cloud LDAP/RADIUS gateways.',
    badge: 'Full Zero-Trust',
    ctaLabel: 'Deploy Enterprise',
    entitlements: {
      maxIntegratedApps: -1,
      maxTotpAccounts: -1,
      maxVaultItems: -1,
      maxDirectoryEmployees: -1,
      auditRetentionDays: 365,
      csvAuditExport: true,
      pushMfaEnabled: true,
      adminEmployeeAppProvisioning: true,
      ldapRadiusGateways: true,
      globalKillswitch: true,
    },
    features: [
      'Everything in Business Pro + Unlimited directory employees',
      'Cloud LDAPS (Port 636) & Cloud RADIUS 802.1X (Port 1812) Gateways',
      '365-day cryptographic forensic audit retention + CSV/SIEM export',
      'Hardware FIDO2 / Passkey enforcement & Tenant-wide Killswitch',
      'Dedicated multi-tenant RLS isolation & priority compliance support',
    ],
  },
  {
    id: 'free',
    name: 'Free Starter (Individual)',
    accountType: 'individual',
    priceMonthlyUsd: 0,
    priceMonthlyPhp: 0,
    tagline: 'Essential identity protection with 1 integrated application and personal vault.',
    ctaLabel: 'Get Started Free',
    entitlements: {
      maxIntegratedApps: 1,
      maxTotpAccounts: 3,
      maxVaultItems: 5,
      maxDirectoryEmployees: 1,
      auditRetentionDays: 7,
      csvAuditExport: false,
      pushMfaEnabled: false,
      adminEmployeeAppProvisioning: false,
      ldapRadiusGateways: false,
      globalKillswitch: false,
    },
    features: [
      'Up to 1 integrated SSO / Autofill application',
      'Up to 3 3rd-party 2FA Authenticator accounts',
      'Up to 5 encrypted Personal Vault credentials',
      '7-day account movement audit trail',
      'Standard Email OTP & Browser SSO approval',
    ],
  },
  {
    id: 'personal_pro',
    name: 'Personal Pro',
    accountType: 'individual',
    priceMonthlyUsd: 5,
    priceMonthlyPhp: 290,
    tagline: 'Unlimited applications, 2FA authenticator accounts, Push MFA & CSV audit export.',
    badge: 'Best Value',
    highlighted: true,
    ctaLabel: 'Upgrade to Personal Pro',
    entitlements: {
      maxIntegratedApps: -1,
      maxTotpAccounts: -1,
      maxVaultItems: -1,
      maxDirectoryEmployees: 1,
      auditRetentionDays: 90,
      csvAuditExport: true,
      pushMfaEnabled: true,
      adminEmployeeAppProvisioning: false,
      ldapRadiusGateways: false,
      globalKillswitch: false,
    },
    features: [
      'Unlimited integrated SSO & Autofill applications',
      'Unlimited 3rd-party 2FA Authenticator accounts (SHA1/256/512)',
      'Unlimited Zero-Knowledge Personal Vault items (AES-256-GCM)',
      'Mobile Push MFA with Number Matching',
      '90-day movement audit history + CSV export',
    ],
  },
];

function formatLimit(value: number, unit = ''): string {
  if (value < 0) return 'Unlimited';
  return unit ? `${value} ${unit}` : String(value);
}

@Injectable({ providedIn: 'root' })
export class PricingCatalogService {
  private readonly http = inject(HttpClient, { optional: true });

  getFallbackPlans(): PricingPlan[] {
    return FALLBACK_PRICING_PLANS.map((plan) => ({
      ...plan,
      entitlements: { ...plan.entitlements },
      features: [...plan.features],
    }));
  }

  loadPlans(): Observable<PricingPlan[]> {
    const fallback = this.getFallbackPlans();
    if (!this.http) {
      return of(fallback);
    }

    const url = `${environment.apiUrl.replace(/\/+$/, '')}/billing/plans`;
    return this.http.get<BillingPlansResponse>(url).pipe(
      map((res) => this.mergeWithFallback(res?.plans, fallback)),
      catchError(() => of(fallback)),
    );
  }

  private mergeWithFallback(
    remotePlans: Array<Partial<PricingPlan>> | undefined,
    fallback: PricingPlan[],
  ): PricingPlan[] {
    if (!Array.isArray(remotePlans) || remotePlans.length === 0) {
      return fallback;
    }

    return fallback.map((base) => {
      const matched = remotePlans.find(
        (item) => item.id === base.id && item.accountType === base.accountType,
      );
      if (!matched) {
        return base;
      }
      return {
        ...base,
        name: matched.name || base.name,
        priceMonthlyUsd:
          typeof matched.priceMonthlyUsd === 'number'
            ? matched.priceMonthlyUsd
            : base.priceMonthlyUsd,
        priceMonthlyPhp:
          typeof matched.priceMonthlyPhp === 'number'
            ? matched.priceMonthlyPhp
            : base.priceMonthlyPhp,
        tagline: matched.tagline || base.tagline,
        entitlements: matched.entitlements
          ? { ...base.entitlements, ...matched.entitlements }
          : base.entitlements,
        features:
          Array.isArray(matched.features) && matched.features.length > 0
            ? matched.features
            : base.features,
      };
    });
  }

  filterByAudience(plans: PricingPlan[], audience: PricingAudience): PricingPlan[] {
    return plans.filter((p) => p.accountType === audience);
  }

  formatPrimaryPrice(plan: PricingPlan, currency: PricingCurrency): string {
    if (currency === 'PHP') {
      return plan.priceMonthlyPhp === 0
        ? '₱0'
        : `₱${plan.priceMonthlyPhp.toLocaleString('en-US')}`;
    }
    return plan.priceMonthlyUsd === 0 ? '$0' : `$${plan.priceMonthlyUsd}`;
  }

  formatSecondaryPrice(plan: PricingPlan, currency: PricingCurrency): string {
    if (plan.priceMonthlyUsd === 0 && plan.priceMonthlyPhp === 0) {
      return 'Free forever · No credit card required';
    }
    if (currency === 'PHP') {
      return `≈ $${plan.priceMonthlyUsd} USD / month`;
    }
    return `₱${plan.priceMonthlyPhp.toLocaleString('en-US')} PHP / month via PayMongo`;
  }

  buildComparisonRows(plans: PricingPlan[], audience: PricingAudience): ComparisonRow[] {
    const scoped = this.filterByAudience(plans, audience);
    const rows: ComparisonRow[] = [
      {
        category: 'Identity & SSO',
        feature: 'Integrated SSO / Autofill Apps',
        values: scoped.map((p) => formatLimit(p.entitlements.maxIntegratedApps)),
      },
      {
        category: 'MFA & Authenticator',
        feature: '3rd-Party 2FA TOTP Accounts',
        values: scoped.map((p) => formatLimit(p.entitlements.maxTotpAccounts)),
      },
      {
        category: 'MFA & Authenticator',
        feature: 'Mobile Push MFA + Number Matching',
        values: scoped.map((p) => (p.entitlements.pushMfaEnabled ? 'Included' : 'Email OTP Only')),
      },
      {
        category: 'Vault & Autofill',
        feature: 'Zero-Knowledge Encrypted Vault Items',
        values: scoped.map((p) => formatLimit(p.entitlements.maxVaultItems)),
      },
      {
        category: 'Audit & Forensics',
        feature: 'Immutable Audit Log Retention',
        values: scoped.map((p) => `${p.entitlements.auditRetentionDays} days`),
      },
      {
        category: 'Audit & Forensics',
        feature: 'Forensic CSV / SIEM Export',
        values: scoped.map((p) => (p.entitlements.csvAuditExport ? 'Included' : '—')),
      },
    ];

    if (audience === 'company') {
      rows.push(
        {
          category: 'Directory & Gateways',
          feature: 'Directory Employees & Groups',
          values: scoped.map((p) => formatLimit(p.entitlements.maxDirectoryEmployees)),
        },
        {
          category: 'Directory & Gateways',
          feature: 'Cloud LDAPS (636) & RADIUS (1812)',
          values: scoped.map((p) => (p.entitlements.ldapRadiusGateways ? 'Included' : '—')),
        },
        {
          category: 'Zero-Trust Governance',
          feature: 'Tenant-Wide Global Killswitch',
          values: scoped.map((p) => (p.entitlements.globalKillswitch ? 'Included' : '—')),
        },
      );
    }

    return rows;
  }
}
