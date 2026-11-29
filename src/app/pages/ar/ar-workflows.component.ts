import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-ar-workflows',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="wrap block">
      <div class="eyebrow"><span class="flag-chip"></span>سير العمل</div>
      <h1>تتبّع العمل خطوة بخطوة.</h1>
      <p class="intro">ثلاثة أمثلة لصاحب عمل يدير فروعاً أو فرق مشاريع أو مكتباً يتوسّع في عُمان.</p>

      <article class="workflow" *ngFor="let w of flows">
        <div>
          <div class="eyebrow">{{ w.tag }}</div>
          <h3>{{ w.title }}</h3>
          <p>{{ w.desc }}</p>
        </div>
        <ol><li *ngFor="let s of w.steps">{{ s }}</li></ol>
      </article>

      <a class="btn-ink" routerLink="/ar/plans" style="margin-top:28px;">قارن الباقات</a>
    </section>
  `,
  styles: [`:host { display:block; }`]
})
export class ArWorkflowsComponent implements OnInit {
  constructor(private title: Title, private meta: Meta) {}
  ngOnInit(): void {
    this.title.setTitle('سير العمل | BriskPeople');
    this.meta.updateTag({ name: 'description', content: 'سير العمل — BriskPeople' });
  }

  flows = [
    {
      tag: 'الموظفون والإجازات',
      title: 'من سيغطّي المناوبة القادمة؟',
      desc: 'قد يضيع طلب الإجازة في المحادثات قبل اعتماد جدول المناوبات. تتبّع الطلب من الموظف إلى المدير.',
      steps: ['الموظف يطلب يومين', 'المدير يراجع رصيد الإجازة', 'الفريق يؤمّن التغطية ويسجّل القرار']
    },
    {
      tag: 'الوقت والرواتب',
      title: 'ما الساعات الجاهزة لاعتماد الرواتب؟',
      desc: 'يرسل مشرف في صحار ست ساعات إضافية بعد موعد الإقفال المعتاد. كيف يتتبّع فريق المالية التعديل قبل الاعتماد؟',
      steps: ['تسجيل الساعات الإضافية الست', 'مراجعة الساعات مع المشرف', 'مراجعة التسوية في كشف الرواتب']
    },
    {
      tag: 'المشاريع والأداء',
      title: 'أين صُرفت ساعات المشروع؟',
      desc: 'لدى شركة خدمات مشروعان يشتركان في الفريق نفسه. يحتاج المدير إلى سجل يستند إليه في المراجعة القادمة.',
      steps: ['تسجيل الوقت على كل مشروع', 'مراجعة الساعات مع الأهداف المتفق عليها', 'توثيق الملاحظات والاتفاق على الهدف التالي']
    }
  ];
}
