import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupModificationMenuComponent } from './group-modification-menu.component';

describe('GroupModificationMenuComponent', () => {
  let component: GroupModificationMenuComponent;
  let fixture: ComponentFixture<GroupModificationMenuComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GroupModificationMenuComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GroupModificationMenuComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
