import { TitleCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatBadge } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { RouterLink } from '@angular/router';
import { AppStore } from '../../app.store';
import { AuthStore } from '../../auth/auth.store';

@Component({
  selector: 'app-header-actions',
  imports: [MatIcon, MatButtonModule, RouterLink, MatBadge, MatMenuModule, TitleCasePipe],
  templateUrl: './header-actions.html',
  styleUrl: './header-actions.scss',
})
export class HeaderActions {
  store = inject(AppStore);
  authStore = inject(AuthStore);
}
