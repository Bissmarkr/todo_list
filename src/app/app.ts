import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],   // ✅ MUST include CommonModule
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  title = 'My Task List';

  taskList: string[] = [
    'task 1',
    'task 2',
    'task 3',
    'task 4',
    'task 5'
  ];

  addTask(task: string) {
    if (task.trim()) {
      this.taskList.push(task.trim());
    }
  }

  deleteTask(index: number) {
    this.taskList.splice(index, 1);
  }
}

