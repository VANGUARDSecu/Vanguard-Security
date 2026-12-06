import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-final-cta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './final-cta.html',
  styleUrls: ['./final-cta.css'],
})
export class FinalCta {
  private readonly router = inject(Router);

  navigateTo(path: string, queryParams?: Record<string, string>): void {
    void this.router.navigate([path], queryParams ? { queryParams } : undefined);
  }
}
