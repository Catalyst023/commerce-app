import { inject } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { patchState, signalStore, withMethods, withState } from '@ngrx/signals';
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
  username?: string | null;
  password?: string | null;
};

export type LoginReqForm = FormGroup<{
  username: FormControl<string | null | undefined>;
  password: FormControl<string | null | undefined>;
}>;

export const initialAuthState: AuthState = {
  user: null,
  isAuthenticated: false,
  token: null,
};

export const AuthStore = signalStore(
  {
    providedIn: 'root',
  },
  withState(initialAuthState as AuthState),
  withMethods((store, toaster = inject(Toaster)) => ({
    login: ({ username, password }: LoginRequest) => {
      if (username && password) {
        const user: User = {
          id: '1',
          name: 'John Doe',
          email: username,
        };
        patchState(store, { user, isAuthenticated: true });

        toaster.success('Login successful!');
        return true;
      }

      toaster.success('Login failed!');
      return false;
    },
  })),
);
