import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-ar-features',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="wrap block">
      <div class="eyebrow"><span class="flag-chip"></span>المزايا</div>
      <h1>تعرّف على وحدات الموارد البشرية الثماني.</h1>
      <p class="intro">اختر سير العمل الذي ترغب في تجربته. تأكّد من الوحدات واللغات وإعدادات الرواتب المشمولة في عرض السعر الخاص بمنشأتك في عُمان.</p>

      <div class="catalogue">
        <article class="guide" *ngFor="let f of modules">
          <span class="module-icon material-symbols-outlined">{{ f.icon }}</span>
          <h2>{{ f.title }}</h2>
          <p>{{ f.desc }}</p>
          <a class="line" [href]="f.href">تفاصيل الوحدة · {{ f.title }}</a>
        </article>
      </div>

      <a class="btn-ink" routerLink="/ar/demo">اطلب عرضاً</a>

      <aside class="ed-aside" style="margin-top:28px;">
        <h3>الأدوات المجانية والوصول إلى الحساب</h3>
        <div class="resource-links" style="margin-top:14px;">
          <a class="line" href="https://www.briskpeople.com/free-workforce-tools">حاسبات القوى العاملة</a>
          <a class="line" href="https://www.briskpeople.com/free-tools">أدوات عامة</a>
          <a class="line" href="https://www.briskpeople.com/pricing">الأسعار الأصلية وعرض البدء المجاني</a>
          <a class="line" href="https://login.briskpeople.com">دخول العملاء</a>
          <a class="line" href="https://www.briskpeople.com/sign-up">إنشاء حساب</a>
        </div>
      </aside>
    </section>
  `,
  styles: [`:host { display:block; }`]
})
export class ArFeaturesComponent implements OnInit {
  constructor(private title: Title, private meta: Meta) {}
  ngOnInit(): void {
    this.title.setTitle('المزايا | BriskPeople');
    this.meta.updateTag({ name: 'description', content: 'المزايا — BriskPeople' });
  }

  modules = [
    { title: 'إدارة الموظفين', icon: 'groups', desc: 'ابحث عن موظف واطّلع على مديره المباشر وسجله الوظيفي ومستنداته والعهد المسلّمة إليه.', href: 'https://www.briskpeople.com/employee-management' },
    { title: 'تهيئة الموظفين الجدد', icon: 'rocket_launch', desc: 'حدّد مهام اليوم الأول للموظف الجديد، وتابع التوقيعات الإلكترونية والتعريف بالفريق والتدريب من لوحة الترحيب.', href: 'https://www.briskpeople.com/onboarding-software' },
    { title: 'إدارة الإجازات', icon: 'event_available', desc: 'يتحقق الموظفون من أرصدتهم ويقدّمون طلباتهم، ويراجع المديرون الغيابات قبل اعتماد الإجازة التالية.', href: 'https://www.briskpeople.com/leave-management' },
    { title: 'إدارة الحضور', icon: 'schedule', desc: 'راجع سجلات الدخول والخروج وساعات العمل والعمل الإضافي قبل إقفال دورة الرواتب.', href: 'https://www.briskpeople.com/attendance-management' },
    { title: 'أتمتة الرواتب', icon: 'payments', desc: 'تتبّع مدخلات الرواتب والاستقطاعات خلال مراحل الاعتماد. يستطيع الموظفون تنزيل قسائم الرواتب والرجوع إلى الدورات السابقة.', href: 'https://www.briskpeople.com/payroll-management' },
    { title: 'سجلات الساعات', icon: 'hourglass_top', desc: 'راجع الوقت الذي أمضاه الفريق في كل مشروع أو مهمة، وتحقّق من الساعات المستخدمة في الفوترة.', href: 'https://www.briskpeople.com/timesheet-management-software' },
    { title: 'إدارة الأداء', icon: 'trending_up', desc: 'حدّد الأهداف واجمع التقييمات الذاتية وآراء الزملاء والمديرين، وارجع إلى التقييمات السابقة في المراجعة التالية.', href: 'https://www.briskpeople.com/performance-management' },
    { title: 'مساعد الموارد البشرية الذكي', icon: 'smart_toy', desc: 'يمكن للموظف الاستفسار عن رصيد إجازته أو تقديم طلب أو التحقق من حالة حضوره. اطلب تجربة المساعد بسؤال متكرر من فريقك.', href: 'https://www.briskpeople.com/ai-assistant' }
  ];
}
