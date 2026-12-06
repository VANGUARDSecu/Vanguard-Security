import { Component, OnInit, HostListener, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NewUserGuideService } from '../../../../shared/new-user-guide/new-user-guide.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
})
export class Navbar implements OnInit {
  private readonly guideService = inject(NewUserGuideService);
  isScrolled = false;
  mobileMenuOpen = false;
  activeSection = 'home';

  navLinks = [
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Features', href: '#services' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'Security', href: '#about' },
    { label: 'FAQ', href: '#faq' },
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {}

  @HostListener('window:scroll', [])
  onScroll(): void {
    this.isScrolled = window.scrollY > 20;
    this.updateActiveSection();
  }

  private updateActiveSection(): void {
    const sections = ['home', 'how-it-works', 'services', 'pricing', 'about', 'faq'];
    for (const id of [...sections].reverse()) {
      const el = document.getElementById(id);
      if (el && window.scrollY >= el.offsetTop - 130) {
        this.activeSection = id;
        break;
      }
    }
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
  }

  scrollTo(sectionId: string, event: Event): void {
    event.preventDefault();
    this.mobileMenuOpen = false;
    const el = document.getElementById(sectionId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }

  navigateTo(path: string): void {
    this.mobileMenuOpen = false;
    void this.router.navigate([path]);
  }

  openQuickGuide(): void {
    this.mobileMenuOpen = false;
    this.guideService.openFromLanding('company-admin');
  }
}
