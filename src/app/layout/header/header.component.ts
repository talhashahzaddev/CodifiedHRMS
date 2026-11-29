import { Component, OnInit, OnDestroy, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { Subscription, filter } from 'rxjs';
import { LanguageService } from '../../core/services/language.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  isMenuOpen = false;
  isScrolled = false;
  isDropdownOpen = false;        // desktop mega dropdown
  isMobileDropdownOpen = false;  // mobile accordion

  // ── Language (stable fields — recomputed only on navigation) ──
  isAr = false;
  toggleHref = '/ar';
  toggleLabel = 'العربية';
  navItems: { label: string; link?: string; dropdown?: boolean }[] = [];
  featuresLabel = 'Features';
  demoLink = '/book-demo';
  demoLabel = 'Request a demo';
  loginLabel = 'Login';
  private sub?: Subscription;

  private readonly navEn: { label: string; link?: string; dropdown?: boolean }[] = [
    { label: 'Home', link: '/' },
    { label: 'Features', dropdown: true },
    { label: 'Pricing', link: '/pricing' },
    { label: 'About', link: '/about' },
    { label: 'Blog', link: '/blog' }
  ];
  private readonly navAr: { label: string; link?: string; dropdown?: boolean }[] = [
    { label: 'الرئيسية', link: '/ar' },
    { label: 'المزايا', dropdown: true },
    { label: 'سير العمل', link: '/ar/workflows' },
    { label: 'الباقات', link: '/ar/plans' },
    { label: 'دليل عُمان', link: '/ar/oman-guide' }
  ];

  constructor(private router: Router, private language: LanguageService) {}

  private syncLang(url: string): void {
    this.isAr = this.language.isAr;
    this.toggleHref = this.language.toggleUrl(url);
    this.toggleLabel = this.isAr ? 'English' : 'العربية';
    // Assign STABLE array references (never a fresh array per change-detection
    // cycle) so *ngFor + routerLinkActive don't churn into an infinite loop.
    this.navItems = this.isAr ? this.navAr : this.navEn;
    this.featuresLabel = this.isAr ? 'المزايا' : 'Features';
    this.demoLink = this.isAr ? '/ar/demo' : '/book-demo';
    this.demoLabel = this.isAr ? 'اطلب عرضاً' : 'Request a demo';
    this.loginLabel = this.isAr ? 'تسجيل الدخول' : 'Login';
  }

  @HostListener('window:scroll', [])
  onWindowScroll(): void {
    this.isScrolled = window.scrollY > 10;
  }

  // Close desktop dropdown on outside click
  @HostListener('document:click', ['$event'])
  onDocClick(e: MouseEvent): void {
    const target = e.target as HTMLElement;
    if (!target.closest('.features-trigger') && !target.closest('.mega-overlay')) {
      this.isDropdownOpen = false;
    }
  }

  ngOnInit(): void {
    this.syncLang(this.router.url);
    this.sub = this.router.events
      .pipe(filter(e => e instanceof NavigationEnd))
      .subscribe((e: NavigationEnd) => this.syncLang(e.urlAfterRedirects));
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
    // Reset mobile accordion when closing menu
    if (!this.isMenuOpen) this.isMobileDropdownOpen = false;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
    this.isMobileDropdownOpen = false;
  }

  openDropdown(): void  { this.isDropdownOpen = true; }
  closeDropdown(): void { this.isDropdownOpen = false; }
  toggleDropdown(): void { this.isDropdownOpen = !this.isDropdownOpen; }

  features = [
    {
      id: '1',
      title: 'Employee Management',
      description: 'Manage employees, managers, and HR roles with department positions in one centralized system.',
      icon: 'groups',
      route: '/employee-management'
    },
    {
      id: '2',
      title: 'Attendance',
      description: 'Accurately track employee work hours, leaves, and overtime with our integrated system.',
      icon: 'schedule',
      route: '/attendance-management'
    },
    {
      id: '3',
      title: 'Leave Management',
      description: 'Streamline employee leave requests, approvals, and balance tracking easily.',
      icon: 'event_available',
      route: '/leave-management'
    },
    {
      id: '4',
      title: 'Timesheets',
      description: 'Log time against projects and tasks for better resource management and billing.',
      icon: 'hourglass_top',
      route: '/timesheet-management-software'
    },
    {
      id: '5',
      title: 'Performance',
      description: 'Manage employee reviews, set goals, and foster a culture of continuous improvement.',
      icon: 'trending_up',
      route: '/performance-management'
    },
    {
      id: '6',
      title: 'Automated Payroll',
      description: 'Simplify payroll processing with automated calculations and approvals.',
      icon: 'payments',
      route: '/payroll-management'
    },
    {
      id: '7',
      title: 'AI Assistant',
      description: 'Track goals and reviews with intelligent AI support for smarter employee growth.',
      icon: 'smart_toy',
      route: '/ai-assistant'
    },
    {
      id: '8',
      title: 'Seamless Onboarding',
      description: 'Create a positive first-day experience. Keep onboarding simple and stress-free.',
      icon: 'rocket_launch',
      route: '/onboarding-software'
    }
  ];
}