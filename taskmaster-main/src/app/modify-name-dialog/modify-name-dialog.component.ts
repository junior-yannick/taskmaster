import {Component, Inject} from '@angular/core';
import {MAT_DIALOG_DATA, MatDialogContent, MatDialogRef} from '@angular/material/dialog';
import {MatFormField, MatLabel} from '@angular/material/form-field';
import {FormsModule} from '@angular/forms';
import {MatIcon} from '@angular/material/icon';
import {MatInput} from '@angular/material/input';
import {MatButton, MatIconButton} from '@angular/material/button';

@Component({
  selector: 'app-modify-name-dialog',
  imports: [
    MatFormField,
    FormsModule,
    MatLabel,
    MatDialogContent,
    MatIcon,
    MatInput,
    MatIconButton,
    MatButton
  ],
  templateUrl: './modify-name-dialog.component.html',
  styleUrl: './modify-name-dialog.component.css'
})
export class ModifyNameDialogComponent {
  newName: string = '';

  constructor(
    private dialogRef: MatDialogRef<ModifyNameDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { groupName: string }
  ) {}

  close() {
    this.dialogRef.close(); //
  }

  validate() {
    if (this.newName.trim() === '') {
      alert('Veuillez entrer un nouveau nom.');
      return;
    }
    this.dialogRef.close(this.newName); //
  }

}
