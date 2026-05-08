import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TaskGroupSelectionComponent } from './task-group-selection.component';

describe('TaskGroupSelectionComponent', () => {
  let component: TaskGroupSelectionComponent;
  let fixture: ComponentFixture<TaskGroupSelectionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TaskGroupSelectionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TaskGroupSelectionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
