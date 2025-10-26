import { Component, inject, input } from '@angular/core';
import { MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { AppStore, ProductCartItem } from '../../app.store';

@Component({
  selector: 'app-counter',
  imports: [MatIcon, MatIconButton],
  templateUrl: './counter.html',
  styleUrl: './counter.scss',
})
export class Counter {
  store = inject(AppStore);

  item = input.required<ProductCartItem>();
}
