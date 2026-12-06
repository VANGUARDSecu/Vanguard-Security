import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { firstValueFrom } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { PricingCatalogService } from './pricing-catalog.service';

describe('PricingCatalogService', () => {
  let service: PricingCatalogService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [PricingCatalogService, provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(PricingCatalogService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('hydrates live plans from GET /billing/plans and merges backend pricing accurately', async () => {
    const promise = firstValueFrom(service.loadPlans());

    const req = httpMock.expectOne(`${environment.apiUrl}/billing/plans`);
    expect(req.request.method).toBe('GET');
    req.flush({
      plans: [
        {
          id: 'business_pro',
          accountType: 'company',
          name: 'Business Pro',
          priceMonthlyUsd: 35,
          priceMonthlyPhp: 1990,
        },
      ],
    });

    const plans = await promise;
    const businessPro = plans.find((p) => p.id === 'business_pro' && p.accountType === 'company');
    expect(businessPro?.priceMonthlyUsd).toBe(35);
    expect(businessPro?.priceMonthlyPhp).toBe(1990);
    expect(businessPro?.highlighted).toBe(true);
  });

  it('falls back deterministically to the built-in catalog when /billing/plans is unreachable', async () => {
    const promise = firstValueFrom(service.loadPlans());

    const req = httpMock.expectOne(`${environment.apiUrl}/billing/plans`);
    req.error(new ProgressEvent('network error'));

    const plans = await promise;
    expect(plans.length).toBe(5);
    expect(service.filterByAudience(plans, 'company').length).toBe(3);
    expect(service.filterByAudience(plans, 'individual').length).toBe(2);
  });

  it('formats USD/PHP prices and builds audience-specific comparison rows', () => {
    const fallback = service.getFallbackPlans();
    const businessPro = fallback.find((p) => p.id === 'business_pro')!;

    expect(service.formatPrimaryPrice(businessPro, 'USD')).toBe('$29');
    expect(service.formatPrimaryPrice(businessPro, 'PHP')).toBe('₱1,690');

    const companyRows = service.buildComparisonRows(fallback, 'company');
    expect(companyRows.some((r) => r.feature.includes('Cloud LDAPS'))).toBe(true);

    const individualRows = service.buildComparisonRows(fallback, 'individual');
    expect(individualRows.some((r) => r.feature.includes('Cloud LDAPS'))).toBe(false);
  });
});
