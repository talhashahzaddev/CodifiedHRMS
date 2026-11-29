import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-ar-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="hero">
      <div class="herotext">
        <div class="eyebrow"><span class="flag-chip"></span>شؤون الموظفين / عُمان</div>
        <h1>وسّع فريقك.<br><em>واحتفظ بوضوح الرؤية.</em></h1>
        <p>اجمع سجلات الموظفين والحضور والرواتب في مكان واحد، وتعرّف على ما يحتاج إلى اهتمامك مع نمو أعمالك في عُمان.</p>
        <div class="actions">
          <a class="btn-ink" routerLink="/ar/demo">اطلب عرضاً</a>
          <a class="outline" routerLink="/ar/plans">استكشف الباقات</a>
        </div>
      </div>
      <figure class="art">
        <img src="oman.webp" alt="رسم لجبال عُمان مستوحى من الجبل الأخضر" loading="eager" />
        <figcaption><span>الجبل الأخضر</span><span>عُمان</span></figcaption>
      </figure>
    </section>

    <section class="band">
      <div class="wrap split">
        <div>
          <div class="eyebrow">سير العمل عن قرب</div>
          <h2>راجع التغيير<br>قبل يوم الصرف.</h2>
          <p>يرسل مشرف في صحار ست ساعات إضافية بعد موعد الإقفال المعتاد. كيف يتتبّع فريق المالية التعديل قبل الاعتماد؟</p>
          <a class="line" routerLink="/ar/workflows">استكشف سير العمل</a>
        </div>
        <div class="slip">
          <div class="sliptop"><b>مراجعة الرواتب</b><small>مثال توضيحي</small></div>
          <div class="sliprow"><span>الفرع</span><b>صحار</b></div>
          <div class="sliprow"><span>الوقت الإضافي</span><strong>٦ ساعات</strong></div>
          <div class="sliprow"><span>المسؤول عن الخطوة التالية</span><b>{{ steps[stage].owner }}</b></div>
          <div class="stamp" aria-live="polite">{{ steps[stage].status }}</div>
          <button type="button" class="advance-btn" (click)="advance()">{{ steps[stage].action }}</button>
        </div>
      </div>
    </section>

    <section class="wrap block">
      <div class="eyebrow">الباقات</div>
      <h2>ابدأ من حيث تتراكم المهام.</h2>
      <div class="cards">
        <article class="tier">
          <small>الأساسيات</small>
          <h3>سجل واضح لكل موظف</h3>
          <p>لصاحب العمل الذي يتابع بنفسه أرصدة الإجازات والمستندات الناقصة.</p>
          <ul><li>سجلات الموظفين</li><li>قوائم مهام التهيئة</li><li>طلبات الإجازة وأرصدتها</li></ul>
          <a class="line" routerLink="/ar/demo" [queryParams]="{plan:'Essentials'}">ناقش باقة الأساسيات</a>
        </article>
        <article class="tier tier-dark">
          <small>العمليات</small>
          <h3>إقفال رواتب أكثر سلاسة</h3>
          <p>للفرق التي تراجع الحضور والعمل الإضافي وتغيّرات الأجور في نهاية كل شهر.</p>
          <ul><li>كل مزايا الأساسيات</li><li>الحضور والعمل الإضافي</li><li>حساب الرواتب واعتمادها</li></ul>
          <a class="line" routerLink="/ar/demo" [queryParams]="{plan:'Operations'}">ناقش باقة العمليات</a>
        </article>
        <article class="tier tier-warm">
          <small>النمو</small>
          <h3>رؤية أوضح مع توسّع الفرق</h3>
          <p>لأصحاب الأعمال الذين يفوّضون المهام للمديرين ويتابعون وقت المشاريع وتطوير الموظفين.</p>
          <ul><li>كل مزايا العمليات</li><li>سجلات ساعات المشاريع</li><li>الأهداف وتقييم الأداء</li></ul>
          <a class="line" routerLink="/ar/demo" [queryParams]="{plan:'Growth'}">ناقش باقة النمو</a>
        </article>
      </div>
    </section>
  `,
  styles: [`:host { display:block; }`]
})
export class ArHomeComponent implements OnInit {
  constructor(private title: Title, private meta: Meta) {}

  ngOnInit(): void {
    this.title.setTitle('إدارة شؤون الموظفين للشركات النامية في عُمان | BriskPeople');
    this.meta.updateTag({ name: 'description', content: 'إدارة شؤون الموظفين للشركات النامية في عُمان — BriskPeople' });
  }

  stage = 0;
  steps = [
    { owner: 'مشرف الفرع', status: 'بانتظار التأكيد', action: 'أكّد الساعات التجريبية' },
    { owner: 'فريق المالية', status: 'تم تأكيد الساعات الست', action: 'راجع التسوية التجريبية' },
    { owner: 'فريق المالية', status: 'الساعات الست جاهزة لكشف الرواتب', action: 'أعد عرض المثال' }
  ];

  advance(): void { this.stage = (this.stage + 1) % this.steps.length; }
}
