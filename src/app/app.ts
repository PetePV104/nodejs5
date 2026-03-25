import { Component } from '@angular/core';
import { TeacherComponent } from './teacher/teacher';

@Component({
  selector: 'app-root',
  imports: [TeacherComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
