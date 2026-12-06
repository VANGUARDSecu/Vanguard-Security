import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ActivatedRoute, convertToParamMap } from '@angular/router';
import { RegisterComponent } from './register.component';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the register component', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with invalid empty form', () => {
    expect(component.registerForm.valid).toBeFalsy();
  });

  it('should validate password matching', () => {
    component.registerForm.patchValue({
      firstName: 'John',
      lastName: 'Doe',
      companyName: 'Acme Security',
      email: 'john@acme.com',
      phone: '+15550192834',
      password: 'Password123!',
      confirmPassword: 'MismatchPassword',
      agreeTerms: true,
    });

    expect(component.registerForm.errors?.['passwordMismatch']).toBeTruthy();

    component.registerForm.patchValue({
      confirmPassword: 'Password123!',
    });

    expect(component.registerForm.errors?.['passwordMismatch']).toBeFalsy();
    expect(component.registerForm.valid).toBeTruthy();
  });

  it('should enforce password complexity: 8+ chars, lowercase, uppercase, and special char', () => {
    const passwordControl = component.registerForm.get('password');

    // Too short (< 8 chars)
    passwordControl?.setValue('Short1!');
    expect(passwordControl?.hasError('minlength')).toBe(true);

    // Missing lowercase
    passwordControl?.setValue('PASSWORD123!');
    expect(passwordControl?.hasError('missingLower')).toBe(true);

    // Missing uppercase
    passwordControl?.setValue('password123!');
    expect(passwordControl?.hasError('missingUpper')).toBe(true);

    // Missing special character
    passwordControl?.setValue('Password123');
    expect(passwordControl?.hasError('missingSpecial')).toBe(true);

    // Valid strong password (like user's example Manayon123!)
    passwordControl?.setValue('Manayon123!');
    expect(passwordControl?.valid).toBe(true);
    expect(component.allPasswordRulesMet).toBe(true);
  });

  it('should switch account type between individual and company and adjust validators', () => {
    expect(component.accountType()).toBe('individual');
    expect(component.registerForm.get('companyName')?.hasError('required')).toBeFalsy();

    component.setAccountType('company');
    expect(component.accountType()).toBe('company');
    expect(component.registerForm.get('companyName')?.hasError('required')).toBeTruthy();

    component.setAccountType('individual');
    expect(component.accountType()).toBe('individual');
    expect(component.registerForm.get('companyName')?.hasError('required')).toBeFalsy();
  });

  it('preselects company accountType and displays selected plan pill from Pricing queryParams', () => {
    const route = TestBed.inject(ActivatedRoute);
    vi.spyOn(route.snapshot, 'queryParamMap', 'get').mockReturnValue(
      convertToParamMap({ accountType: 'company', plan: 'business_pro' }),
    );

    component.ngOnInit();
    fixture.detectChanges();

    expect(component.accountType()).toBe('company');
    expect(component.selectedPlanLabel()).toBe('Business Pro ($29 / mo)');
    const pill = fixture.nativeElement.querySelector('[data-testid="register-selected-plan-pill"]');
    expect(pill?.textContent).toContain('Business Pro ($29 / mo)');
  });
});
