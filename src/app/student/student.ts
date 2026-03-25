import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class StudentComponent {
  @Input() question: string = '';

  @Output() answerEvent = new EventEmitter<string>();

  answer: string = 'თბილისი';

  sendAnswer() {
    this.answerEvent.emit(this.answer);
  }
}
