import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DemoService {
  getMediaSegments(): string[] {
    return [
      'KCNC-DEN (CBS) — Mar 29 2021 — Denver school board investigation',
      'KUSA-DEN (NBC) — Mar 30 2021 — Colorado wildfire update',
      'KDVR-DEN (FOX) — Mar 31 2021 — Local election results',
      'KMGH-DEN (ABC) — Apr 01 2021 — Denver housing market report',
    ];
  }
}
