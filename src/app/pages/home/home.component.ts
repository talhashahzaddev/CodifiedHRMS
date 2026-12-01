import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';
import { Feature } from '../../models/feature.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit, OnDestroy {
  private readonly defaultTitle = 'People operations for growing businesses in Oman | BriskPeople';
  private readonly defaultDescription = 'BriskPeople brings employee records, attendance and payroll into one place for businesses growing in Oman — clear workflows for people, payroll and projects.';
  private readonly defaultKeywords = 'People operations software, HR software Oman, attendance management, payroll software Oman';

  readonly seo = {
    title: 'People operations for growing businesses in Oman | BriskPeople',
    description: 'BriskPeople brings employee records, attendance and payroll into one place for businesses growing in Oman — clear workflows for people, payroll and projects.',
    focusKeyword: 'Human Resource Management System (HRMS)',
    altTags: ['Human Resource Management System', 'HR MANAGEMENT', 'Time Tracker software', 'Payroll Management', 'employee performance tracking system'] as const
  };

  constructor(
    private titleService: Title,
    private meta: Meta
  ) {}

  ngOnInit(): void {
    this.titleService.setTitle(this.seo.title);
    this.meta.updateTag({ name: 'description', content: this.seo.description });
    this.meta.updateTag({ name: 'keywords', content: this.seo.focusKeyword });
    this.meta.updateTag({ property: 'og:title', content: this.seo.title });
    this.meta.updateTag({ property: 'og:description', content: this.seo.description });
    this.meta.updateTag({ name: 'twitter:title', content: this.seo.title });
    this.meta.updateTag({ name: 'twitter:description', content: this.seo.description });
  }

  ngOnDestroy(): void {
    this.titleService.setTitle(this.defaultTitle);
    this.meta.updateTag({ name: 'description', content: this.defaultDescription });
    this.meta.updateTag({ name: 'keywords', content: this.defaultKeywords });
  }

  // ── Interactive payroll stepper (hero workflow) ───────────
  stage = 0;
  steps = [
    { owner: 'Branch supervisor', status: 'Awaiting confirmation', action: 'Confirm sample hours' },
    { owner: 'Finance team', status: '6 hours confirmed', action: 'Review sample adjustment' },
    { owner: 'Finance team', status: '6 hours ready for payroll', action: 'Replay example' }
  ];

  advance(): void {
    this.stage = (this.stage + 1) % this.steps.length;
  }

  // ── All 8 features — used in the modules grid ──────────────
  allFeatures: Feature[] = [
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

  // ── 3 latest blogs — used in the blog section ──────────────
  latestBlogs = [
    {
      id: '1',
      title: 'Why Switch to HRMS from Old Spreadsheets?',
      excerpt: 'Learn why growing businesses switch from Excel to HRMS for accurate payroll, attendance tracking, compliance control, and smoother daily HR operations.',
      category: 'culture',
      date: 'May 21, 2024',
      type: 'BLOG',
      image: 'https://res.cloudinary.com/dn7o89asj/image/upload/v1771424575/y7li6e4nbmkeca9vsjvr.png',
      route: '/hrms-vs-spreadsheets-for-hr-management'
    },
    {
      id: '2',
      title: 'How HRMS Payroll Simplifies Salary, Attendance, and Compliance Together',
      excerpt: 'Discover how HRMS payroll brings salary, attendance, and compliance into one streamlined system, reducing errors, manual work, and payroll stress for HR teams.',
      category: 'culture',
      date: 'May 18, 2024',
      type: 'ARTICLE',
      image: 'https://res.cloudinary.com/dn7o89asj/image/upload/v1771498169/jpcs34yfj6ltegzjbdz6.png',
      route: '/hrms-payroll-salary-attendance-compliance'
    },
    {
      id: '3',
      title: 'How to Choose the Best Employee Attendance Tracker for Small Teams',
      excerpt: 'Discover how to pick the right attendance tracker that fits your team size, budget, and HR workflow without overcomplicating daily operations.',
      category: 'attendance',
      date: 'May 18, 2024',
      type: 'ARTICLE',
      image: 'https://res.cloudinary.com/dn7o89asj/image/upload/v1771484129/g7bkuxk3bcd1gjwqrpcu.png',
      route: '/choose-best-employee-attendance-tracker'
    }
  ];

  // ── Old 3-item features kept for backward compatibility ─────
  // (used nowhere in the new template but kept so nothing breaks)
  features: Feature[] = [
    {
      id: '1',
      title: 'AI Assistant',
      description: 'Track goals and reviews with intelligent AI support. Get smarter insights and guidance to help employees grow consistently',
      icon: 'smart_toy',
      route: '/ai-assistant'
    },
    {
      id: '2',
      title: 'Seamless Onboarding',
      description: 'Create a positive first-day experience for every new hire. Keep onboarding simple, structured, and stress-free for teams.',
      icon: 'rocket_launch',
      route: '/onboarding-software'
    },
    {
      id: '3',
      title: 'Automated Payroll',
      description: 'Simplify payroll processing with automated calculations and approvals. Pay employees on time while reducing errors and administrative effort.',
      icon: 'payments',
      route: '/payroll-management'
    }
  ];

  HR_MANAGEMENT_SIMPLIFIED: string[] = [
    'Easy access to employee documents and key information',
    'A centralized employee database that grows with your team',
    'Clear HR workflows for daily tasks and approvals',
    'Organized HR processes for consistent people management'
  ];

  TIME_AND_ATTENDANCE: string[] = [
    'Clear tracking of employee working hours and attendance',
    'Attendance records that support accurate payroll processing',
    'Real-time check-in and check-out entries',
    'Consistent attendance rules and policies across teams'
  ];

  PAYROLL_MANAGEMENT: string[] = [
    'Salary calculations based on attendance and work hours',
    'Clear payslips with earnings and deductions details',
    'Payroll records that support planning and audits'
  ];

  PERFORMANCE_MANAGEMENT: string[] = [
    'Self-review tools for employees and managers',
    'Performance reports stored inside the HR system',
    'Goal tracking linked to team and individual targets',
    '360 performance reviews with defined review formats'
  ];
}