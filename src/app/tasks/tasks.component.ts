import { Component, Input } from '@angular/core';
import { TasksService } from './tasks.services';

@Component({
  selector: 'app-tasks',
  standalone:false,
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  @Input({required :true}) name!: string;
  @Input({required :true}) userId!: string;
  isAddingTask = false;

  constructor(private tasksService: TasksService) {}

  get selectedUserTasks() {
    return this.tasksService.getUserTasks(this.userId);
  }

  onStartAddTask() {
    console.log('TasksComponent onStartAddTask called');
    this.isAddingTask = true;
  }

  onCloseAddTask() {
    console.log('TasksComponent onCancelAddTask called');
    this.isAddingTask = false;
  }

}
