import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { StatusLicenciaComponent } from './status-licencia.component';

describe('StatusLicenciaComponent', () => {
  let component: StatusLicenciaComponent;
  let fixture: ComponentFixture<StatusLicenciaComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ StatusLicenciaComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(StatusLicenciaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
