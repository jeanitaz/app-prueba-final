import { TestBed } from '@angular/core/testing';
import { CanDeactivateFn } from '@angular/router';

import { rgistroLibroGuard } from './rgistro-libro-guard';

describe('rgistroLibroGuard', () => {
  const executeGuard: CanDeactivateFn<unknown> = (...guardParameters) => 
      TestBed.runInInjectionContext(() => rgistroLibroGuard(...guardParameters));

  beforeEach(() => {
    TestBed.configureTestingModule({});
  });

  it('should be created', () => {
    expect(executeGuard).toBeTruthy();
  });
});
