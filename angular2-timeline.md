# Angular Timeline Component: angular2-timeline

> A responsive Angular timeline component with custom dot colors. Covers the angular2-timeline npm library and a small standalone version to copy for Angular 17+.

- **Author:** Keshav Lingala (Senior Software Engineer), https://keshav.codes
- **Published:** August 2020
- **Project page:** https://keshav.codes/angular2-timeline/ (screenshots and diagrams are on that page)
- **Tech:** Angular, CSS, HTML, Typescript
- **Live demo:** https://www.npmjs.com/package/angular2-timeline
- **Source:** https://github.com/keshavlingala/angular2-timeline
- **Topics:** Angular Library, Angular Reusable library, angular2, timeline, npm module, NPM Registry, Keshav Lingala, Keshav Reddy, Keshav Reddy Lingala, Lingala Keshav Reddy, Keshav

---

*Figure: Screenshot of the timeline UI*

## Overview

A lightweight, CSS-based Angular library, published to npm, for rendering dynamic data as a clean, responsive timeline. Each item's colors are individually customizable so the component blends into any design.

> This library is no longer maintained. It was built for Angular 10 and last published in August 2020. On a newer version, copy the [standalone component below](#angular-timeline-without-a-library) instead.

## Installation

Install from npm:

```bash
> npm i angular2-timeline
```

Add the timeline module to your app:

```typescript
import {TimelineModule} from "angular2-timeline";

@NgModule({
    ...
  imports: [
    TimelineModule,
    ...
  ],
```

## Exposed Components

- `TimelineComponent`
- `TimelineItemComponent`

## How to use

```html
<timeline>
  <timeline-item>
 <!-- your content here -->
  </timeline-item>
</timeline>
```

A complete example with statically and dynamically added items:

```typescript
import {Component} from '@angular/core';

@Component({
  selector: 'app-root',
  template: `
    <button (click)="more.push(0)">Add More</button>
    <timeline>
      <timeline-item>
        <div style="background-color: azure;padding: 10px;box-shadow: 3px 3px 15px 3px #6565656b;">
          <h1>Title</h1>
          <h4>Subtitle</h4>
          <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
            industry's
            standard dummy text ever since the 1500s.</p>
        </div>
      </timeline-item>
      <timeline-item>
        <div style="background-color: azure;padding: 10px;box-shadow: 3px 3px 15px 3px #6565656b;">
          <h1>Title</h1>
          <h4>Subtitle</h4>
          <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the
            industry's
            standard dummy text ever since the 1500s.</p>
        </div>
      </timeline-item>
      <timeline-item *ngFor="let i of more">
        <div style="background-color: azure;padding: 10px;box-shadow: 3px 3px 15px 3px #6565656b;">
          <h1>Title</h1>
          <h4>Subtitle</h4>
        </div>
      </timeline-item>
    </timeline>
  `,
})
export class AppComponent {
  more = [];
}
```

Set a dot color per item with a HEX code:

```html
<timeline>
    <timeline-item color="#42b5b6">
        <!--Your Content Goes Here-->
    </timeline-item>
</timeline>
```

## Angular Timeline Without a Library

A vertical timeline needs very little code, so on Angular 17 and up I'd write it as a standalone component rather than install a package. The line is a left border, and the dot is positioned on top of it:

```typescript
import {Component, Input} from '@angular/core';

@Component({
  selector: 'timeline-item',
  standalone: true,
  template: `
    <span class="dot" [style.background-color]="color"></span>
    <ng-content></ng-content>
  `,
  styles: [`
    :host {
      display: block;
      position: relative;
      padding: 0 0 24px 28px;
      border-left: 3px solid #007bff7a;
    }
    .dot {
      position: absolute;
      left: -8px;
      top: 4px;
      width: 13px;
      height: 13px;
      border-radius: 50%;
    }
  `],
})
export class TimelineItemComponent {
  @Input() color = '#ec407a';
}
```

Then loop over your data. Anything you put inside the tag becomes the content of that item:

```typescript
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [TimelineItemComponent],
  template: `
    @for (event of events; track event.title) {
      <timeline-item [color]="event.color">
        <h3>{{ event.title }}</h3>
        <p>{{ event.date }}</p>
      </timeline-item>
    }
  `,
})
export class AppComponent {
  events = [
    {title: 'Kickoff', date: 'Jan 2026', color: '#ec407a'},
    {title: 'Beta', date: 'Mar 2026', color: '#26c6da'},
    {title: 'Launch', date: 'Jun 2026', color: '#ffc107'},
  ];
}
```

## Features

- Mobile responsive
- Customizable dot color for each timeline item

***

---

From the project archive of Keshav Lingala: https://keshav.codes. Machine-readable index: https://keshav.codes/llms.txt
