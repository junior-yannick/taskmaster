import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModifyNameDialogComponent } from './modify-name-dialog.component';

describe('ModifyNameDialogComponent', () => {
  let component: ModifyNameDialogComponent;
  let fixture: ComponentFixture<ModifyNameDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModifyNameDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ModifyNameDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
