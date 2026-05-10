import { Component, output, signal } from '@angular/core';
import { AddUser } from './add-user/add-user';
import { User } from '../../models/users';

@Component({
  selector: 'app-header',
  imports: [AddUser],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {

   showForm = signal(false);
   add = output<User>();

  openForm() {
    this.showForm.set(true);
  }

  closeForm() {
    this.showForm.set(false);
  }

  addUser(user: User) {

    console.log(user);

    this.add.emit(user);
    this.showForm.set(false);

  }
}
