import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VmupdateComponent } from './vmupdate.component';

describe('VmupdateComponent', () => {
  let component: VmupdateComponent;
  let fixture: ComponentFixture<VmupdateComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VmupdateComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(VmupdateComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
