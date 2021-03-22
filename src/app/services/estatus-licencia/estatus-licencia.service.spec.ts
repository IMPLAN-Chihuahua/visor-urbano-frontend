import { TestBed } from '@angular/core/testing';

import { EstatusLicenciaService } from './estatus-licencia.service';

describe('EstatusLicenciaService', () => {
  let service: EstatusLicenciaService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EstatusLicenciaService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
