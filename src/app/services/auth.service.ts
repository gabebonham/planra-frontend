import { Injectable, signal } from '@angular/core';
import { User } from '../models/user';
import { ApiResponse } from '../dtos/api.response';
import { UserResponse } from '../dtos/user.response';


const MOCK_USER: User = {
    id: 'f47ac10b-58cc-4372-a567-0e02b2c3n001',
    name: 'Gabriel Grote',
    email: 'gabriel@gmail.com',
    createdAt: new Date(),
    password: '123'
};

@Injectable({ providedIn: 'root' })
export class AuthService {

    private _checkingAuth = signal(true);
    readonly checkingAuth = this._checkingAuth.asReadonly();

    private _currentUser = signal<UserResponse | null>(null);
    readonly currentUser = this._currentUser.asReadonly();

    async checkAuth(): Promise<boolean> {
        try {
            const result = await this.me();

            if (result.success && result.data) {
                this._currentUser.set(result.data);
                return true;
            }

            this._currentUser.set(null);
            return false;

        } catch {
            this._currentUser.set(null);
            return false;

        } finally {
            this._checkingAuth.set(false);
        }
    }

    async me(): Promise<ApiResponse<UserResponse | null>> {
        this._checkingAuth.set(true);

        try {
            return { success: true, data: MOCK_USER, error: '', statusCode: 200 };
        } finally {
            this._checkingAuth.set(false);
        }
    }

    async logout() {
        this._currentUser.set(null);
        return { success: true, data: null, error: '', statusCode: 200 };
    }
}