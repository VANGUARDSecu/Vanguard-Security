import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import {
  PricingAudience,
  PricingCatalogService,
  PricingCurrency,
  PricingPlan,
} from '../../services/pricing-catalog.service';

@Component({
  selector: 'app-pricing',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pricing.html',
  styleUrls: ['./pricing.css'],
})
export class Pricing implements OnInit {
  private readonly catalog = inject(PricingCatalogService);
  private readonly router = inject(Router);

  readonly allPlans = signal<PricingPlan[]>(this.catalog.getFallbackPlans());
  readonly audience = signal<PricingAudience>('company');
  readonly currency = signal<PricingCurrency>('USD');
  readonly showComparison = signal<boolean>(true);

  readonly visiblePlans = computed(() =>
    this.catalog.filterByAudience(this.allPlans(), this.audience()),
  );

  readonly comparisonRows = computed(() =>
    this.catalog.buildComparisonRows(this.allPlans(), this.audience()),
  );

  ngOnInit(): void {
    this.catalog.loadPlans().subscribe((plans) => {
      if (plans && plans.length > 0) {
        this.allPlans.set(plans);
      }
    });
  }

  setAudience(audience: PricingAudience): void {
    this.audience.set(audience);
  }

  setCurrency(currency: PricingCurrency): void {
    this.currency.set(currency);
  }

  toggleComparison(): void {
    this.showComparison.update((open) => !open);
  }

  formatPrimaryPrice(plan: PricingPlan): string {
    return this.catalog.formatPrimaryPrice(plan, this.currency());
  }

  formatSecondaryPrice(plan: PricingPlan): string {
    return this.catalog.formatSecondaryPrice(plan, this.currency());
  }

  formatQuota(limit: number): string {
    return limit < 0 ? 'Unlimited' : String(limit);
  }

  selectPlan(plan: PricingPlan): void {
    void this.router.navigate(['/register'], {
      queryParams: {
        accountType: plan.accountType,
        plan: plan.id,
      },
    });
  }
}
