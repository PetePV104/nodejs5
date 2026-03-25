import { Component } from '@angular/core';
import { StudentComponent } from '../student/student';

@Component({
  selector: 'app-teacher',
  standalone: true,
  imports: [StudentComponent],
  templateUrl: './teacher.html',
  styleUrl: './teacher.css',
})
export class TeacherComponent {
  question: string = 'რა არის საქართველოს დედაქალაქი?';

  studentAnswer: string = '';

  receiveAnswer(ans: string) {
    this.studentAnswer = ans;
  }
}
