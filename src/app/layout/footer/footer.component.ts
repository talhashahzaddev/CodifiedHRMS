import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit, OnDestroy {
  currentYear = new Date().getFullYear();
  isAr = false;
  private sub?: Subscription;

  constructor(private router: Router, private language: LanguageService) {}

  ngOnInit(): void {
    this.isAr = this.language.isAr;
    this.sub = this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe(() => (this.isAr = this.language.isAr));
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  /** Small translation helper for footer headings/labels. */
  t(en: string, ar: string): string {
    return this.isAr ? ar : en;
  }
}
