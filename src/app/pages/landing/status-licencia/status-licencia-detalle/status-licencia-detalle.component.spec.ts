import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { StatusLicenciaDetalleComponent } from './status-licencia-detalle.component';

describe('StatusLicenciaDetalleComponent', () => {
  let component: StatusLicenciaDetalleComponent;
  let fixture: ComponentFixture<StatusLicenciaDetalleComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ StatusLicenciaDetalleComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(StatusLicenciaDetalleComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
