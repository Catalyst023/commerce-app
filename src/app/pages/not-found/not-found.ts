import { Component } from '@angular/core';
import { Empty } from '../../components/empty/empty';

@Component({
  selector: 'app-not-found',
  imports: [Empty],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss',
})
export default class NotFound {}
