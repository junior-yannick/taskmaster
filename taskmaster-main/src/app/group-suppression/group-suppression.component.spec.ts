import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupSuppressionComponent } from './group-suppression.component';

describe('GroupSuppressionComponent', () => {
  let component: GroupSuppressionComponent;
  let fixture: ComponentFixture<GroupSuppressionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GroupSuppressionComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GroupSuppressionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
