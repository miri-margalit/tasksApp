import { Component, input, output } from '@angular/core';
import { User } from '../../models/users';

@Component({
  selector: 'app-users-list',
  imports: [],
  templateUrl: './users-list.html',
  styleUrl: './users-list.css',
})
export class UsersList {
  usersList = input<User[]>();

  userSelected = output<User>();

  selectUser( user : User ){
    this.userSelected.emit(user);
  }
}
