import { Component } from '@angular/core';
import { DemoService } from '../../services/demo';

@Component({
  selector: 'app-services-page',
  imports: [],
  templateUrl: './services-page.html',
  styleUrl: './services-page.css',
})
export class ServicesPage {
  results: string[] = [];
  loading = false;
  fetched = false;

  constructor(private demoService: DemoService) {}

  fetchData() {
    this.loading = true;
    this.fetched = false;
    this.results = [];

    setTimeout(() => {
      this.results = this.demoService.getMediaSegments();
      this.loading = false;
      this.fetched = true;
    }, 1500);
  }

  reset() {
    this.results = [];
    this.fetched = false;
  }
}
    