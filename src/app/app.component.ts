import { Component } from '@angular/core';
import { DUMMY_USERS } from './dummy-users';

@Component({
  selector: 'app-root',
  standalone: false,
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title(title: any) {
    throw new Error('Method not implemented.');
  }
  users = DUMMY_USERS;
  selectedUserId: string | undefined ='' ;

  get selectedUser() {
    console.log(this.users.find((user)=> user.id === this.selectedUserId));
    return this.users.find((user)=> user.id === this.selectedUserId)!;
  }
  
  onSelectUser(id:string) {
    this.selectedUserId =id;
    console.log('selected user id: ',id);
  }

}
