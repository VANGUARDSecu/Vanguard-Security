import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SecurityFaq } from './security-faq';

describe('SecurityFaq Component', () => {
  let component: SecurityFaq;
  let fixture: ComponentFixture<SecurityFaq>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SecurityFaq],
    }).compileComponents();

    fixture = TestBed.createComponent(SecurityFaq);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('opens the first FAQ item by default and toggles items cleanly', () => {
    expect(component.openId()).toBe('mfa-methods');
    expect(fixture.nativeElement.querySelector('[data-testid="faq-answer-mfa-methods"]')).toBeTruthy();

    const billingBtn = fixture.nativeElement.querySelector(
      '[data-testid="faq-trigger-billing-tiers"]',
    ) as HTMLButtonElement;
    billingBtn.click();
    fixture.detectChanges();

    expect(component.openId()).toBe('billing-tiers');
    expect(fixture.nativeElement.querySelector('[data-testid="faq-answer-billing-tiers"]')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('[data-testid="faq-answer-mfa-methods"]')).toBeNull();

    // Clicking open item again collapses it
    billingBtn.click();
    fixture.detectChanges();
    expect(component.openId()).toBeNull();
  });
});
