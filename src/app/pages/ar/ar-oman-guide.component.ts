import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-ar-oman-guide',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="wrap block">
      <div class="eyebrow"><span class="flag-chip"></span>دليل عُمان</div>
      <h1>قبل أول عرض لنظام الرواتب.</h1>
      <p class="intro">ناقش هذه الأسئلة مع المسؤول المالي باستخدام مثال من دورة رواتب فعلية بعد إزالة البيانات الشخصية.</p>

      <article class="guide" *ngFor="let g of guides">
        <h3>{{ g.q }}</h3>
        <p>{{ g.a }}</p>
        <a *ngIf="g.link" class="line" [href]="g.link" target="_blank" rel="noopener">{{ g.linkText }}</a>
      </article>

      <a class="btn-ink" routerLink="/ar/demo" style="margin-top:28px;">اطلب عرضاً</a>
    </section>
  `,
  styles: [`:host { display:block; }`]
})
export class ArOmanGuideComponent implements OnInit {
  constructor(private title: Title, private meta: Meta) {}
  ngOnInit(): void {
    this.title.setTitle('دليل عُمان | BriskPeople');
    this.meta.updateTag({ name: 'description', content: 'دليل عُمان — BriskPeople' });
  }

  guides = [
    {
      q: 'هل يستطيع الفريق المالي مراجعة ملف الأجور؟',
      a: 'في نظام حماية الأجور العُماني، ترسل المنشأة ملف الأجور إلى بنكها للتحقق منه. أحضر النموذج المعتمد من بنكك واطلب مطابقة الإجمالي مع الرواتب المعتمدة والتحقق من توافق الملف.',
      link: 'https://gov.om/en/w/cbo-enables-electronic-linkage-to-wages-protection-system',
      linkText: 'البنك المركزي العُماني · حماية الأجور'
    },
    {
      q: 'ما بيانات القوى العاملة التي تهمّك؟',
      a: 'تختلف متطلبات التعمين باختلاف النشاط والمهنة. حدّد التصنيفات المعتمدة في منشأتك واسأل عن كيفية مراجعة سجلات الموظفين المرتبطة بها.',
      link: 'https://decree.om/2023/rd20230053/',
      linkText: 'قانون العمل · المادة ٢٣'
    },
    {
      q: 'من يملك صلاحية اعتماد التعديل؟',
      a: 'جرّب إدخال ساعات إضافية متأخرة. اسأل من يستطيع تعديلها، وكيف يصل الاعتماد إلى المالية، ومن يحق له الاطلاع على الرواتب. اتفق على الصلاحيات قبل التطبيق.',
      link: '',
      linkText: ''
    }
  ];
}
