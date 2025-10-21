import { TestBed } from '@angular/core/testing';

import { WyborService } from './wybor.service';

describe('WyborService', () => {
  let service: WyborService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(WyborService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
