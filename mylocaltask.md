# Angular Kanban Board with Drag and Drop (Angular 17 + CDK)

> A drag-and-drop Kanban board in Angular 17 using the Angular CDK and local storage, with no backend. Includes a live demo, source and a minimal example to copy.

- **Author:** Keshav Lingala (Senior Software Engineer), https://keshav.codes
- **Published:** April 2024
- **Project page:** https://keshav.codes/mylocaltask/ (screenshots and diagrams are on that page)
- **Tech:** HTML, CSS, Angular, Typescript, Firebase, Github Actions
- **Live demo:** https://mylocaltask.web.app
- **Source:** https://github.com/keshavlingala/mylocaltask
- **Topics:** Angular 17, Kanban, Drag and Drop, Angular Material, Typescript, 2 Day Project, keshavlingala, Keshav Lingala, Keshav Reddy, Keshav Reddy Lingala, Lingala Keshav Reddy, Keshav

---

> This project later evolved into [SheetBoard](/sheetboard/): the same drag-and-drop board, re-engineered in React with each board backed by a Google Sheet instead of browser local storage.

An Angular Kanban board with three columns, drag and drop between them, and no backend. [Try the live demo](https://mylocaltask.web.app) or read the [source on GitHub](https://github.com/keshavlingala/mylocaltask).

### Key Features

- Built on Angular 17, using its latest features for a modern, responsive UI
- Angular CDK Drag and Drop for smooth task management
- Database-free architecture: tasks are stored locally in the browser, keeping data private
- Intuitive task creation, updating, and deletion

### Technologies Used

- Angular 17 (standalone components, custom directives)
- Angular Material (Dialog, Snackbar, Icons, Buttons, Cards, Tooltips, CDK Drag and Drop)
- HTML5 / SCSS
- TypeScript
- Local Storage
- GitHub Actions for CI/CD
- Firebase Hosting

> What makes this project unique? It was built purely for fun over just 2 days, showcasing how quickly Angular 17 can deliver an efficient, enjoyable web app.

> I wanted my own task-management tool that was simple, intuitive, and visually appealing. This project let me experiment with Angular 17's latest features and build something genuinely pleasant to use every day.

## How to Build a Kanban Board in Angular

The Angular CDK does the hard part. `@angular/cdk/drag-drop` handles pointer events, previews and sorting, so a working board comes down to three directives and one method:

- **`cdkDropList`** marks each column as a place cards can land.
- **`cdkDrag`** makes each card draggable.
- **`cdkDropListGroup`** connects the columns, so cards can move between them.

Install the CDK with `npm i @angular/cdk`. This is the smallest complete version, as one standalone component for Angular 17 and up:

```typescript
import {Component} from '@angular/core';
import {CdkDrag, CdkDragDrop, CdkDropList, CdkDropListGroup, moveItemInArray, transferArrayItem} from '@angular/cdk/drag-drop';

interface Task { id: number; title: string; }

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [CdkDropListGroup, CdkDropList, CdkDrag],
  template: `
    <div class="board" cdkDropListGroup>
      @for (column of columns; track column.name) {
        <section>
          <h2>{{ column.name }}</h2>
          <div class="tasks" cdkDropList [cdkDropListData]="column.tasks" (cdkDropListDropped)="drop($event)">
            @for (task of column.tasks; track task.id) {
              <div class="task" cdkDrag>{{ task.title }}</div>
            }
          </div>
        </section>
      }
    </div>
  `,
  styles: [`
    .board { display: flex; gap: 16px; }
    section { flex: 1; }
    .tasks { min-height: 120px; }
  `],
})
export class BoardComponent {
  columns: {name: string; tasks: Task[]}[] = [
    {name: 'Backlog', tasks: [{id: 1, title: 'Write the docs'}]},
    {name: 'In Progress', tasks: [{id: 2, title: 'Build the board'}]},
    {name: 'Completed', tasks: []},
  ];

  drop(event: CdkDragDrop<Task[]>) {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(event.previousContainer.data, event.container.data, event.previousIndex, event.currentIndex);
    }
  }
}
```

`moveItemInArray` reorders a card inside its column, and `transferArrayItem` moves it to another one. The `min-height` on the column matters: without it an empty column collapses, and there is nothing left to drop onto.

### Connecting Columns by Hand

My app names each list and connects them explicitly instead of using a group. It takes more markup, but it lets you control which moves are allowed, such as blocking Backlog from going straight to Completed:

```html
<div
  cdkDropList
  #backlogList="cdkDropList"
  [cdkDropListConnectedTo]="[todoList, doneList]"
  [cdkDropListData]="data.backlog"
  (cdkDropListDropped)="drop($event)">
```

### Saving the Board Without a Backend

Every change goes through one service. It holds the board in a `BehaviorSubject` and writes it to `localStorage` each time it updates, so a refresh brings everything back:

```typescript
this._data.asObservable().subscribe({
  next: (data) => {
    localStorage.setItem('taskData', JSON.stringify(data))
  },
})
```

The catch is that the board lives in one browser on one device. Fixing that is what led to [SheetBoard](/sheetboard/).

# Screenshots

### Home Screen

Create, update, and delete tasks in a Kanban-style layout, complete with a trash bin for deleted tasks and the ability to export tasks as a JSON file.

*Figure: Home Screen*

### Trash Screen

Recover deleted tasks or remove them permanently.

*Figure: Trash Screen*

### Drag and Drop

Organize tasks across stages with drag-and-drop.

*Figure: Drag and Drop Screen*

> Use the demo button below to try it now. You can also view the source code on GitHub.

---

From the project archive of Keshav Lingala: https://keshav.codes. Machine-readable index: https://keshav.codes/llms.txt
