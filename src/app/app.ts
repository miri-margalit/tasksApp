import { Component, computed, input, signal } from '@angular/core';
import { User } from '../models/users';
import { Task } from '../models/tasks';
import { Header } from './header/header';
import { UsersList } from './users-list/users-list';
import { TasksScreen } from './tasks-screen/tasks-screen';

@Component({
  selector: 'app-root',
  imports: [Header, UsersList,TasksScreen],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  users = signal<User[]>([
    {
    id: 1,
    firstName: 'Miri',
    lastName: 'Cohen',
    email: 'miri.cohen@gmail.com',
    img: 'assets/user1.jpg',
    categories: ['work', 'design']
  },
  {
    id: 2,
    firstName: 'Noa',
    lastName: 'Levi',
    email: 'noa.levi@gmail.com',
    img: 'assets/user2.jpg',
    categories: ['school', 'tasks']
  },
  {
    id: 3,
    firstName: 'Yael',
    lastName: 'Mizrahi',
    email: 'yael.m@gmail.com',
    img: 'assets/user3.png',
    categories: ['home', 'shopping']
  },
  {
    id: 4,
    firstName: 'Rivka',
    lastName: 'Gold',
    email: 'rivka.gold@gmail.com',
    img: 'assets/user4.png',
    categories: ['health', 'fitness']
  }
  ]);

  selectedUser = signal<User | null>(null);

  onUserSelected(user : User){
    this.selectedUser.set(user);
  }

  onAddUser(user: User) {

  this.users.update(users => [
    ...users,
    {
      ...user,
      id: users.length + 1
    }
  ]);

}

}
