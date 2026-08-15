import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Task } from '../../../../core/models/task.model';

@Component({
  selector: 'app-task-item',
  templateUrl: './task-item.component.html',
  styleUrls: ['./task-item.component.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class TaskItemComponent {
  @Input({ required: true }) task!: Task;
  @Output() edit = new EventEmitter<Task>();
  @Output() delete = new EventEmitter<string>();
  @Output() toggleComplete = new EventEmitter<Task>();

  onEdit(event: Event) {
    event.stopPropagation();
    this.edit.emit(this.task);
  }

  onDelete(event: Event) {
    event.stopPropagation();
    this.delete.emit(this.task.id);
  }

  onToggle(event: any) {
    this.toggleComplete.emit({ ...this.task, completed: event.detail.checked });
  }
}
