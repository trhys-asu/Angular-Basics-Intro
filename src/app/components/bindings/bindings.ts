import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-bindings',
  imports: [FormsModule],
  templateUrl: './bindings.html',
  styleUrl: './bindings.css',
})
export class Bindings {
  username = 'Picasso';
  isDisabled = false;
  typedValue = '';
}
