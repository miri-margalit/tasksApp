import { Component, effect, input, signal } from '@angular/core';
import { User } from '../../models/users';
import { Task } from '../../models/tasks';
import { AddTask } from './add-task/add-task';

@Component({
  selector: 'app-tasks-screen',
  imports: [AddTask],
  templateUrl: './tasks-screen.html',
  styleUrl: './tasks-screen.css',
})
export class TasksScreen {

  selectedUser = input<User | null>();

  tasks = signal<Task[]>([
    {
    id: 1,
    userId: 1,
    title: 'Finish project',
    description: 'Complete the Angular project',
    dueDate: '2026-05-01'
  },
  {
    id: 2,
    userId: 1,
    title: 'Buy materials',
    description: 'Buy design materials for work',
    dueDate: '2026-05-03'
  },

  // משתמש 2
  {
    id: 3,
    userId: 2,
    title: 'Study for test',
    description: 'Prepare for math exam',
    dueDate: '2026-05-02'
  },
  {
    id: 4,
    userId: 2,
    title: 'Submit homework',
    description: 'Submit programming assignment',
    dueDate: '2026-05-04'
  },

  // משתמש 3
  {
    id: 5,
    userId: 3,
    title: 'Grocery shopping',
    description: 'Buy food for the week',
    dueDate: '2026-05-01'
  },
  {
    id: 6,
    userId: 3,
    title: 'Clean house',
    description: 'General house cleaning',
    dueDate: '2026-05-05'
  },

  // משתמש 4
  {
    id: 7,
    userId: 2,
    title: 'Gym workout',
    description: 'Leg day training',
    dueDate: '2026-05-02'
  },
  {
    id: 8,
    userId: 1,
    title: 'Doctor appointment',
    description: 'Annual checkup',
    dueDate: '2026-05-06'
  }
  ]);
  
  completeTask(taskId: number) {
    this.tasks.update(tasks =>
      tasks.filter(t => t.id !== taskId)
    );
  }

  getUserTasks(): Task[] {
    const user = this.selectedUser();
    const tasks = this.tasks();

    if (!user) return [];

    return tasks.filter(task => task.userId === user.id);
  }

  showForm = signal(false);

  openForm(value : boolean){
    this.showForm.set(value)
  }

  addTask(task: Task) {
    this.tasks.update(t => [...t, task]);
    this.showForm.set(false);
  }

  closeForm() {
    this.showForm.set(false);
  }
};
