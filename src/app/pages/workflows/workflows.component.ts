import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { Title, Meta } from '@angular/platform-browser';

@Component({
  selector: 'app-workflows',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <section class="wrap block">
      <div class="eyebrow"><span class="flag-chip"></span>Workflows</div>
      <h1>Follow the work.</h1>
      <p class="intro">
        Three examples for an owner managing branches, project teams or a growing
        office in Oman.
      </p>

      <article class="workflow" *ngFor="let w of flows">
        <div>
          <div class="eyebrow">{{ w.tag }}</div>
          <h3>{{ w.title }}</h3>
          <p>{{ w.desc }}</p>
        </div>
        <ol>
          <li *ngFor="let step of w.steps">{{ step }}</li>
        </ol>
      </article>

      <a class="btn-ink" routerLink="/pricing" style="margin-top:28px;">Compare the plans</a>
    </section>
  `,
  styles: [`:host { display:block; }`]
})
export class WorkflowsComponent implements OnInit {
  constructor(private title: Title, private meta: Meta) {}

  ngOnInit(): void {
    this.title.setTitle('Workflows | BriskPeople Oman');
    this.meta.updateTag({ name: 'description', content: 'Follow the work — three BriskPeople workflow examples for owners managing branches and teams in Oman.' });
  }

  flows = [
    {
      tag: 'People & leave',
      title: 'Who is covering the next shift?',
      desc: 'A leave request in a chat can disappear by the time the rota is agreed. Follow one request from employee to manager.',
      steps: ['Employee requests two days', 'Manager checks the leave balance', 'Team confirms cover and records the decision']
    },
    {
      tag: 'Time & payroll',
      title: 'Which hours are ready for payroll?',
      desc: 'A supervisor in Sohar reports six extra hours after the usual cut-off. See how finance can trace the change before it signs off.',
      steps: ['Capture the six additional hours', 'Confirm the hours with the supervisor', 'Review the adjustment in the pay run']
    },
    {
      tag: 'Projects & performance',
      title: 'Where did the project hours go?',
      desc: 'A services business has two projects sharing the same team. Give the manager a record to discuss at the next review.',
      steps: ['Log time against each project', 'Review hours alongside agreed goals', 'Record feedback and agree the next goal']
    }
  ];
}
