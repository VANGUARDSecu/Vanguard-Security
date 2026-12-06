import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

export interface FooterLink {
  label: string;
  href?: string;
  route?: string;
}

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './footer.html',
  styleUrls: ['./footer.css'],
})
export class Footer {
  currentYear = new Date().getFullYear();

  productLinks: FooterLink[] = [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Single Sign-On & MFA', href: '#services' },
    { label: 'Pricing & Plans', href: '#pricing' },
    { label: 'Zero-Trust Architecture', href: '#about' },
    { label: 'Security FAQ', href: '#faq' },
  ];

  devLinks: FooterLink[] = [
    { label: 'OIDC 1.0 + PKCE Flow', href: '#how-it-works' },
    { label: 'Cloud LDAP & RADIUS', href: '#services' },
    { label: 'Audit & Killswitch', href: '#services' },
    { label: 'Console Sign In', route: '/login' },
    { label: 'Create Free Account', route: '/register' },
  ];

  companyLinks: FooterLink[] = [
    { label: 'Architecture', href: '#about' },
    { label: 'Enterprise Plans', href: '#pricing' },
    { label: 'Compliance Ready', href: '#home' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Emergency Revocation', route: '/revoke-session' },
  ];
}
