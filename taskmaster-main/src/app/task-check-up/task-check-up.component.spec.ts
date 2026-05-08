import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskCheckUpComponent } from './task-check-up.component';

describe('TaskCheckUpComponent', () => {
  let component: TaskCheckUpComponent;
  let fixture: ComponentFixture<TaskCheckUpComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskCheckUpComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaskCheckUpComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
