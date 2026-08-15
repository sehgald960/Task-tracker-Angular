import { Component, inject } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonLabel,
  IonCheckbox,
  IonButton,
  IonButtons,
  IonBadge,
  IonRefresher,
  IonRefresherContent,
} from '@ionic/angular/standalone';
import { TaskService } from '../../../../core/services/task.service';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../../core/services/auth.service';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.page.html',
  styleUrls: ['./task-list.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonList,
    IonItem,
    IonLabel,
    IonCheckbox,
    IonButton,
    IonButtons,
    RouterLink,
    IonBadge,
    IonRefresher,
    IonRefresherContent
  ],
})
export class TaskListPage {
  private taskService = inject(TaskService);
  private auth = inject(AuthService);

  readonly tasks = this.taskService.tasks;
  readonly user = this.auth.user;

  deleteTask(id: string) {
    this.taskService.deleteTask(id);
  }

  toggleComplete(id: string) {
    this.taskService.toggleComplete(id);
  }

  logout() {
    this.auth.logout();
  }

  handleRefresh(event: any) {
    setTimeout(() => {
      event.target.complete();
    }, 1000);
  }
}