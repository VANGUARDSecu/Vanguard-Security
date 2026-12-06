import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrls: ['./about.css'],
})
export class About {
  readonly stats = [
    { val: 'RS256', key: 'asymmetric JWKS token signing' },
    { val: 'AES-256', key: 'client-side zero-knowledge vault' },
    { val: 'RLS', key: 'PostgreSQL multi-tenant isolation' },
    { val: '4 Apps', key: 'web, mobile, extension & gateways' },
  ];

  readonly tags = [
    'OIDC 1.0 + PKCE',
    'Supabase + RLS',
    'NestJS Authorization Server',
    'Angular SSR',
    'React Native Authenticator',
    'PayMongo Billing Engine',
  ];
}
