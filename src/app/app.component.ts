import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { WyborComponent } from './wybor/wybor.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, WyborComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'zadanie';
}
