import { Component, input, output, signal } from '@angular/core';
import { User } from '../../../models/users';
import { Task } from '../../../models/tasks';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-add-task',
  imports: [FormsModule],
  templateUrl: './add-task.html',
  styleUrl: './add-task.css',
})
export class AddTask {

  selectedUser = input<User | null>();
  taskAdded = output<Task>();
  cancel = output<void>();

  dateError = signal(false);

  add(form: NgForm) {

    

    if (form.invalid || !this.selectedUser()) return;

    this.dateError.set(false);

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const dueDate = new Date(form.value.dueDate);

    if (dueDate < today) {
      this.dateError.set(true)
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      userId: this.selectedUser()?.id || 0,
      title: form.value.title,
      description: form.value.description,
      dueDate: form.value.dueDate
    };

    this.taskAdded.emit(newTask);
    form.reset();
  }

  cancelForm(form: NgForm) {
    form.reset();
    this.cancel.emit();
  }
}

