import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ZonificacionComponent } from './zonificacion.component';

describe('ZonificacionComponent', () => {
  let component: ZonificacionComponent;
  let fixture: ComponentFixture<ZonificacionComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ZonificacionComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ZonificacionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
