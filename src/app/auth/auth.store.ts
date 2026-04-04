import { effect, inject } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { Toaster } from '../services/toaster';

export type User = {
  id: string;
  name: string;
  email: string;
};

export type AuthState = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
};

export type LoginRequest = {
  email?: string | null;
  password?: string | null;
};

export type LoginReqForm = FormGroup<{
  email: FormControl<string | null | undefined>;
  password: FormControl<string | null | undefined>;
}>;

const AUTH_STORAGE_KEY = 'commerce_auth_state';

export const initialAuthState: AuthState = {
  user: null,
  isAuthenticated: false,
  token: null,
};

function loadAuthState(): AuthState {
  const stored = localStorage.getItem(AUTH_STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      console.error('Failed to parse stored auth state', e);
    }
  }
  return initialAuthState;
}

export const AuthStore = signalStore(
  {
    providedIn: 'root',
  },
  withState(loadAuthState()),
  withMethods((store, toaster = inject(Toaster)) => ({
    login: ({ email, password }: LoginRequest) => {
      if (email && password) {
        const user: User = {
          id: '1',
          name: email.split('@')[0], // Mock name from email
          email: email,
        };
        patchState(store, { user, isAuthenticated: true, token: 'mock-token' });

        toaster.success('Login successful!');
        return true;
      }

      toaster.error('Login failed!');
      return false;
    },
    signup: (name: string, email: string) => {
      const user: User = {
        id: Math.random().toString(36).substring(7),
        name,
        email,
      };
      patchState(store, { user, isAuthenticated: true, token: 'mock-token' });
      toaster.success('Account created successfully!');
      return true;
    },
    logout: () => {
      patchState(store, initialAuthState);
      localStorage.removeItem(AUTH_STORAGE_KEY);
      toaster.success('Logged out successfully!');
    },
  })),
  withHooks({
    onInit(store) {
      effect(() => {
        const state = {
          user: store.user(),
          isAuthenticated: store.isAuthenticated(),
          token: store.token(),
        };
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(state));
      });
    },
  }),
);
