import { TestBed } from '@angular/core/testing';

import { Auutenticacion } from './auutenticacion';

describe('Auutenticacion', () => {
  let service: Auutenticacion;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Auutenticacion);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
