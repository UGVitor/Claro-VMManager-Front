import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VmcreateComponent } from './vmcreate.component';

describe('VmcreateComponent', () => {
  let component: VmcreateComponent;
  let fixture: ComponentFixture<VmcreateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VmcreateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VmcreateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
