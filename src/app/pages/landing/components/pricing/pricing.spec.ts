import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter, Router } from '@angular/router';
import { environment } from '../../../../../environments/environment';
import { Pricing } from './pricing';

describe('Pricing Component', () => {
  let component: Pricing;
  let fixture: ComponentFixture<Pricing>;
  let httpMock: HttpTestingController;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pricing],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Pricing);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    router = TestBed.inject(Router);
    fixture.detectChanges();

    const req = httpMock.expectOne(`${environment.apiUrl}/billing/plans`);
    req.flush({ plans: [] });
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('defaults to Business & Enterprise audience with 3 plans and switches cleanly to Individual', () => {
    expect(component.audience()).toBe('company');
    expect(component.visiblePlans().length).toBe(3);

    const indBtn = fixture.nativeElement.querySelector(
      '[data-testid="pricing-tab-individual"]',
    ) as HTMLButtonElement;
    indBtn.click();
    fixture.detectChanges();

    expect(component.audience()).toBe('individual');
    expect(component.visiblePlans().length).toBe(2);
    expect(fixture.nativeElement.textContent).toContain('Personal Pro');
  });

  it('switches currency between USD and PHP', () => {
    expect(fixture.nativeElement.textContent).toContain('$29');

    const phpBtn = fixture.nativeElement.querySelector(
      '[data-testid="pricing-currency-php"]',
    ) as HTMLButtonElement;
    phpBtn.click();
    fixture.detectChanges();

    expect(component.currency()).toBe('PHP');
    expect(fixture.nativeElement.textContent).toContain('₱1,690');
  });

  it('navigates to /register with preselected accountType and plan queryParams when clicking a plan CTA', () => {
    const navSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    const ctaBtn = fixture.nativeElement.querySelector(
      '[data-testid="btn-select-company-business_pro"]',
    ) as HTMLButtonElement;
    ctaBtn.click();

    expect(navSpy).toHaveBeenCalledWith(['/register'], {
      queryParams: { accountType: 'company', plan: 'business_pro' },
    });
  });

  it('toggles the detailed feature comparison table', () => {
    expect(fixture.nativeElement.querySelector('[data-testid="pricing-comparison-table"]')).toBeTruthy();

    const toggleBtn = fixture.nativeElement.querySelector(
      '[data-testid="btn-toggle-comparison"]',
    ) as HTMLButtonElement;
    toggleBtn.click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('[data-testid="pricing-comparison-table"]')).toBeNull();
  });
});
