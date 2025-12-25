import { Component ,EventEmitter,inject,Input, Output} from '@angular/core';
import { type Task } from './task.model';
import { DatePipe } from '@angular/common';
import { TasksService } from '../tasks.services';

@Component({
  selector: 'app-task',
  standalone:false,
  templateUrl: './task.component.html',
  styleUrl: './task.component.css'
})
export class TaskComponent {
  @Input({required:true}) task!: Task; 
  private tasksService: TasksService =inject(TasksService);
  

  onCompleteTask() {
    this.tasksService.removeTask(this.task.id);
  }
  
}
