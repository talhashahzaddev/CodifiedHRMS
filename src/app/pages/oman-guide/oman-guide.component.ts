import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-oman-guide',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="wrap block">
      <div class="eyebrow"><span class="flag-chip"></span>Oman guide</div>
      <h1>Before your first payroll demo.</h1>
      <p class="intro">
        Take these questions into the room with your finance lead. Use an
        anonymised example from a real pay period.
      </p>

      <article class="guide" *ngFor="let g of guides">
        <h3>{{ g.q }}</h3>
        <p>{{ g.a }}</p>
        <a *ngIf="g.link" class="line" [href]="g.link" target="_blank" rel="noopener">{{ g.linkText }}</a>
      </article>

      <a class="btn-ink" routerLink="/book-demo" style="margin-top:28px;">Request a demo</a>
    </section>
  `,
  styles: [`:host { display:block; }`]
})
export class OmanGuideComponent implements OnInit {
  constructor(private title: Title, private meta: Meta) {}

  ngOnInit(): void {
    this.title.setTitle('Oman guide | BriskPeople');
    this.meta.updateTag({ name: 'description', content: 'Questions to take into your first payroll demo in Oman — WPS, Omanisation and sign-off settings.' });
  }

  guides = [
    {
      q: 'Can finance check the salary file?',
      a: 'Under Oman’s Wage Protection System, the employer submits its salary file to its bank for verification. Bring the bank’s current template and ask to reconcile a sample total against approved pay. Confirm file compatibility separately for your bank.',
      link: 'https://gov.om/en/w/cbo-enables-electronic-linkage-to-wages-protection-system',
      linkText: 'Central Bank of Oman · WPS'
    },
    {
      q: 'Which workforce figures matter?',
      a: 'Omanisation requirements depend on the activity and occupation. Agree the classifications your business uses and ask how HR could check the underlying employee records.',
      link: 'https://decree.om/2023/rd20230053/',
      linkText: 'Labour Law · Article 23'
    },
    {
      q: 'Who can sign off the change?',
      a: 'Use a late overtime entry as a test. Ask who can amend it, how finance sees approval and who may view salary information. Agree the payroll and access settings before rollout.',
      link: '',
      linkText: ''
    }
  ];
}
