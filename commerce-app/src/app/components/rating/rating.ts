import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-rating',
  imports: [MatIcon, NgClass],
  templateUrl: './rating.html',
  styleUrl: './rating.scss',
})
export class Rating {
  productRating = input.required<number>();
}
