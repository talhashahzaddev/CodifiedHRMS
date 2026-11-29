import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-ar-demo',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  template: `
    <section class="wrap block demogrid">
      <div>
        <div class="eyebrow"><span class="flag-chip"></span>اطلب عرضاً</div>
        <h1>شاهد سير العمل الذي يهمّك.</h1>
        <p class="intro">أخبرنا أين يتباطأ العمل لديك، واطلب مشاهدة مثال كامل من الطلب الأول حتى الاعتماد النهائي.</p>
      </div>

      <form class="ed-form" (ngSubmit)="prepare()">
        <label>اسم الشركة
          <input required name="company" [(ngModel)]="company" autocomplete="organization" maxlength="150">
        </label>
        <label>عدد الموظفين
          <input required name="team" type="number" min="1" max="1000000" [(ngModel)]="team">
        </label>
        <label>الباقة المطلوبة
          <select name="plan" [(ngModel)]="plan">
            <option value="ساعدني في الاختيار">ساعدني في الاختيار</option>
            <option value="الأساسيات">الأساسيات</option>
            <option value="العمليات">العمليات</option>
            <option value="النمو">النمو</option>
          </select>
        </label>
        <label>ما الذي ترغب في مشاهدته؟
          <textarea name="issue" rows="3" maxlength="900" [(ngModel)]="issue"></textarea>
        </label>
        <button class="btn-ink" type="submit">جهّز رسالة الطلب</button>
        <p class="fine">راجع الطلب وأرسله من تطبيق بريدك الإلكتروني.</p>

        <div *ngIf="prepared" aria-live="polite" style="margin-top:14px;">
          <a class="line" [href]="mailHref">افتح مسودة البريد</a>
          <p style="margin-top:8px;">info&#64;briskpeople.com</p>
          <pre style="white-space:pre-wrap;overflow-wrap:anywhere;font:inherit;">{{ draft }}</pre>
        </div>
      </form>
    </section>
  `,
  styles: [`:host { display:block; }`]
})
export class ArDemoComponent implements OnInit {
  company = '';
  team: number | null = null;
  plan = 'ساعدني في الاختيار';
  issue = '';
  prepared = false;
  draft = '';
  mailHref = '';

  constructor(private route: ActivatedRoute, private title: Title, private meta: Meta) {}

  ngOnInit(): void {
    this.title.setTitle('اطلب عرضاً | BriskPeople');
    this.meta.updateTag({ name: 'description', content: 'اطلب عرضاً — BriskPeople' });
    const p = this.route.snapshot.queryParamMap.get('plan');
    const map: Record<string, string> = { Essentials: 'الأساسيات', Operations: 'العمليات', Growth: 'النمو' };
    if (p && map[p]) this.plan = map[p];
  }

  prepare(): void {
    this.draft =
      `مرحباً، نرغب في عرض لمنصة BriskPeople في عُمان.\n\n` +
      `الشركة: ${this.company}\n` +
      `عدد الموظفين: ${this.team ?? ''}\n` +
      `الباقة: ${this.plan}\n` +
      `ما نودّ مشاهدته: ${this.issue}`;
    this.mailHref =
      'mailto:info@briskpeople.com?subject=' +
      encodeURIComponent('طلب عرض BriskPeople في عُمان') +
      '&body=' + encodeURIComponent(this.draft);
    this.prepared = true;
  }
}
