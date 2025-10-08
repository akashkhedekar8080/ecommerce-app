import { Component } from '@angular/core';
import { HomeComponent } from '../components/home.component';

@Component({
  selector: 'ecom-home-page',
  standalone: true,
  imports: [HomeComponent],
  template: ` <ecom-home></ecom-home> `,
  styles: [],
})
export class HomePageComponent {}
