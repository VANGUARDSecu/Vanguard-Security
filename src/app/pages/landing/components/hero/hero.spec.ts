import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Hero } from './hero';

describe('Hero', () => {
  let component: Hero;
  let fixture: ComponentFixture<Hero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hero],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Hero);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and default interactive MFA preview to pending', () => {
    expect(component).toBeTruthy();
    expect(component.previewState()).toBe('pending');
  });

  it('updates interactive MFA Push preview when clicking Approve or Deny', () => {
    const approveBtn = fixture.nativeElement.querySelector(
      '[data-testid="hero-mfa-approve"]',
    ) as HTMLButtonElement;
    approveBtn.click();
    fixture.detectChanges();
    expect(component.previewState()).toBe('approved');
    expect(fixture.nativeElement.querySelector('[data-testid="hero-mfa-result-approved"]')).toBeTruthy();

    component.resetPreview();
    fixture.detectChanges();

    const denyBtn = fixture.nativeElement.querySelector(
      '[data-testid="hero-mfa-deny"]',
    ) as HTMLButtonElement;
    denyBtn.click();
    fixture.detectChanges();
    expect(component.previewState()).toBe('denied');
    expect(fixture.nativeElement.querySelector('[data-testid="hero-mfa-result-denied"]')).toBeTruthy();
  });
});
