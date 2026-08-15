import { Injectable } from '@angular/core';
import { User } from './auth.service';

const STORAGE_KEY = 'task_tracker_tasks';
const AUTH_KEY = 'task_tracker_auth';

@Injectable({ providedIn: 'root' })
export class StorageService {
    // Tasks
    getTasks(): any[] {
        const data = localStorage.getItem(STORAGE_KEY);
        return data ? JSON.parse(data) : [];
    }

    saveTasks(tasks: any[]): void {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    }

    clear(): void {
        localStorage.removeItem(STORAGE_KEY);
    }

    // Auth
    getAuth(): User | null {
        const data = localStorage.getItem(AUTH_KEY);
        return data ? JSON.parse(data) : null;
    }

    saveAuth(user: User): void {
        localStorage.setItem(AUTH_KEY, JSON.stringify(user));
    }

    clearAuth(): void {
        localStorage.removeItem(AUTH_KEY);
    }
}