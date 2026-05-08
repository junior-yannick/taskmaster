import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupVisualisationComponent } from './group-visualisation.component';

describe('GroupVisualisationComponent', () => {
  let component: GroupVisualisationComponent;
  let fixture: ComponentFixture<GroupVisualisationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GroupVisualisationComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GroupVisualisationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
