import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-ar-plans',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="wrap block">
      <div class="eyebrow"><span class="flag-chip"></span>الباقات</div>
      <h1>اختر نقطة البداية.</h1>
      <p class="intro">اختر وفقاً للمهام التي تحتاج إلى تنظيمها، واطلب عرضاً بالريال العُماني حسب عدد الموظفين والإعداد ونطاق التطبيق.</p>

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

      <aside class="ed-aside">
        <h3>كيف يُحدّد عرض السعر؟</h3>
        <p>حدّد عدد موظفيك ومواقع العمل وآلية الرواتب الحالية. اطلب تفصيل الرسوم الدورية وترحيل البيانات والتدريب وأي أعمال خاصة بالبنك.</p>
        <a class="line" routerLink="/ar/features">استعرض الوحدات الثماني</a>
      </aside>
    </section>
  `,
  styles: [`:host { display:block; }`]
})
export class ArPlansComponent implements OnInit {
  constructor(private title: Title, private meta: Meta) {}
  ngOnInit(): void {
    this.title.setTitle('الباقات | BriskPeople');
    this.meta.updateTag({ name: 'description', content: 'الباقات — BriskPeople' });
  }
}
