import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Landing } from './landing';

describe('Landing', () => {
  let component: Landing;
  let fixture: ComponentFixture<Landing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Landing],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(Landing);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create and render all professional MFA Provider sections including Pricing and FAQ', () => {
    expect(component).toBeTruthy();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('app-hero')).toBeTruthy();
    expect(el.querySelector('app-trust-bar')).toBeTruthy();
    expect(el.querySelector('app-how-it-works')).toBeTruthy();
    expect(el.querySelector('app-services')).toBeTruthy();
    expect(el.querySelector('app-pricing')).toBeTruthy();
    expect(el.querySelector('app-about')).toBeTruthy();
    expect(el.querySelector('app-security-faq')).toBeTruthy();
    expect(el.querySelector('app-final-cta')).toBeTruthy();
    expect(el.querySelector('app-footer')).toBeTruthy();
  });
});
