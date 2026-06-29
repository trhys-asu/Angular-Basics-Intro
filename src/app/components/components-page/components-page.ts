import { Component } from '@angular/core';

@Component({
  selector: 'app-components-page',
  imports: [],
  templateUrl: './components-page.html',
  styleUrl: './components-page.css',
})
export class ComponentsPage {
  count = 0;

  add() { this.count++; }
  subtract() {this.count--; }
  reset() { this.count = 0; }
}
