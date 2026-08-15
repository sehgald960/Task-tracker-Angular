import { Injectable, signal } from '@angular/core';
import { Task } from '../models/task.model';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class TaskService {
    private tasksSignal = signal<Task[]>([]);
    readonly tasks = this.tasksSignal.asReadonly();

    constructor(private storage: StorageService) {
        const stored = this.storage.getTasks();
        if (stored.length > 0) {
            this.tasksSignal.set(stored);
        } else {
            // Seed data only if nothing stored
            const seed: Task[] = [
                {
                    id: crypto.randomUUID(),
                    title: 'Learn Angular signals',
                    description: 'Understand signals, computed, effect',
                    completed: false,
                    createdAt: Date.now(),
                },
                {
                    id: crypto.randomUUID(),
                    title: 'Build Ionic app',
                    description: 'Task tracker with CRUD',
                    completed: true,
                    createdAt: Date.now() - 100000,
                },
            ];
            this.tasksSignal.set(seed);
            this.storage.saveTasks(seed);
        }
    }

    private persist() {
        this.storage.saveTasks(this.tasksSignal());
    }

    addTask(task: Omit<Task, 'id' | 'createdAt'>) {
        const newTask: Task = {
            ...task,
            id: crypto.randomUUID(),
            createdAt: Date.now(),
        };
        this.tasksSignal.update(tasks => {
            const updated = [newTask, ...tasks];
            this.persist();
            return updated;
        });
    }

    updateTask(id: string, updates: Partial<Task>) {
        this.tasksSignal.update(tasks => {
            const updated = tasks.map(t =>
                t.id === id ? { ...t, ...updates } : t
            );
            this.persist();
            return updated;
        });
    }

    deleteTask(id: string) {
        this.tasksSignal.update(tasks => {
            const updated = tasks.filter(t => t.id !== id);
            this.persist();
            return updated;
        });
    }

    toggleComplete(id: string) {
        this.tasksSignal.update(tasks => {
            const updated = tasks.map(t =>
                t.id === id ? { ...t, completed: !t.completed } : t
            );
            this.persist();
            return updated;
        });
    }
}