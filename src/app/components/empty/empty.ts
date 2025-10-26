import { Component, input } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-empty',
  imports: [RouterLink, MatButton],
  templateUrl: './empty.html',
  styleUrl: './empty.scss',
})
export class Empty {
  title = input.required<string>();
  subtitle = input.required<string>();
}
