import { Component, inject, OnInit } from '@angular/core';
import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonButton,
  IonButtons,
} from '@ionic/angular/standalone';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../../../core/services/task.service';

@Component({
  selector: 'app-task-form',
  templateUrl: './task-form.page.html',
  styleUrls: ['./task-form.page.scss'],
  standalone: true,
  imports: [
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonItem,
    IonLabel,
    IonInput,
    IonTextarea,
    IonButton,
    IonButtons,
    RouterLink,
    ReactiveFormsModule,
  ],
})
export class TaskFormPage implements OnInit {
  private fb = inject(FormBuilder);
  private taskService = inject(TaskService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  form = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: [''],
  });

  isEdit = false;
  taskId: string | null = null;

  ngOnInit() {
    this.taskId = this.route.snapshot.paramMap.get('id');
    if (this.taskId) {
      this.isEdit = true;
      // For now, simple approach: find from service signal
      const task = this.taskService
        .tasks()
        .find(t => t.id === this.taskId);
      if (task) {
        this.form.patchValue({
          title: task.title,
          description: task.description ?? '',
        });
      }
    }
  }

  onSubmit() {
    if (this.form.invalid) return;

    const { title, description } = this.form.getRawValue();

    if (this.isEdit && this.taskId) {
      this.taskService.updateTask(this.taskId, { title, description });
    } else {
      this.taskService.addTask({
        title,
        description,
        completed: false,
      });
    }

    this.router.navigate(['/tasks']);
  }
}