import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupModificationComponent } from './group-modification.component';

describe('GroupModificationComponent', () => {
  let component: GroupModificationComponent;
  let fixture: ComponentFixture<GroupModificationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GroupModificationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GroupModificationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
