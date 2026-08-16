import { inject, Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';
import { StorageService } from './storage.service';

const AUTH_KEY = 'task_tracker_auth';

export interface User {
    id: string;
    email: string;
    name: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
    private userSignal = signal<User | null>(null);
    readonly user = this.userSignal.asReadonly();
    readonly isAuthenticated = this.userSignal.asReadonly();
    private router = inject(Router);
    private storage = inject(StorageService);
    constructor(
    ) {
        const stored = this.storage.getAuth();
        if (stored) {
            this.userSignal.set(stored);
        }
    }

    login(email: string, password: string): Promise<User> {
        // Mock login: accept any non-empty email/password
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (!email || !password) {
                    reject(new Error('Email and password are required'));
                    return;
                }

                const user: User = {
                    id: crypto.randomUUID(),
                    email,
                    name: email.split('@')[0],
                };

                this.userSignal.set(user);
                this.storage.saveAuth(user);
                resolve(user);
            }, 600); // simulate network delay
        });
    }

    logout() {
        this.userSignal.set(null);
        this.storage.clearAuth();
        this.router.navigate(['/auth/login']);
    }
}