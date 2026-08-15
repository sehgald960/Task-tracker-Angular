import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Task } from '../models/task.model';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class TaskServiceRx {
    private tasksSubject = new BehaviorSubject<Task[]>([]);
    readonly tasks$: Observable<Task[]> = this.tasksSubject.asObservable();

    constructor(private storage: StorageService) {
        const stored = this.storage.getTasks();
        if (stored.length > 0) {
            this.tasksSubject.next(stored);
        } else {
            const seed: Task[] = [
                {
                    id: '1',
                    title: 'Learn Angular signals',
                    description: 'Understand signals, computed, effect',
                    completed: false,
                    createdAt: Date.now(),
                },
            ];
            this.tasksSubject.next(seed);
            this.storage.saveTasks(seed);
        }
    }

    private persist() {
        this.storage.saveTasks(this.tasksSubject.getValue());
    }

    addTask(task: Omit<Task, 'id' | 'createdAt'>) {
        const newTask: Task = {
            ...task,
            id: crypto.randomUUID(),
            createdAt: Date.now(),
        };
        const current = this.tasksSubject.getValue();
        const updated = [newTask, ...current];
        this.tasksSubject.next(updated);
        this.persist();
    }

    updateTask(id: string, updates: Partial<Task>) {
        const current = this.tasksSubject.getValue();
        const updated = current.map(t =>
            t.id === id ? { ...t, ...updates } : t
        );
        this.tasksSubject.next(updated);
        this.persist();
    }

    deleteTask(id: string) {
        const current = this.tasksSubject.getValue();
        const updated = current.filter(t => t.id !== id);
        this.tasksSubject.next(updated);
        this.persist();
    }

    toggleComplete(id: string) {
        const current = this.tasksSubject.getValue();
        const updated = current.map(t =>
            t.id === id ? { ...t, completed: !t.completed } : t
        );
        this.tasksSubject.next(updated);
        this.persist();
    }
}