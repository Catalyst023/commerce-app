import { CurrencyPipe, DatePipe, TitleCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCard, MatCardContent } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDivider } from '@angular/material/divider';
import { RouterLink } from '@angular/router';
import { AppStore } from '../../app.store';
import { BackButton } from '../../components/back-button/back-button';
import { Empty } from '../../components/empty/empty';

@Component({
  selector: 'app-my-orders',
  imports: [
    CurrencyPipe,
    DatePipe,
    TitleCasePipe,
    MatCard,
    MatCardContent,
    MatDivider,
    MatChipsModule,
    MatButtonModule,
    RouterLink,
    BackButton,
    Empty,
  ],
  templateUrl: './my-orders.html',
  styleUrl: './my-orders.scss',
})
export default class MyOrders {
  store = inject(AppStore);
}
