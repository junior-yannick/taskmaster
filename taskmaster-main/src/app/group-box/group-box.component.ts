import { Component } from '@angular/core';

/* Ce composant definit la structure générale de chaque boîte qui permet la navigation vers d'autres composants pour simplifier le code*/
@Component({
  selector: 'app-group-box',
  imports: [],
  templateUrl: './group-box.component.html',
  styleUrl: './group-box.component.css',
  inputs: ['color', 'icon', 'text']
})
export class GroupBoxComponent {
  color!: string;
  icon!: string;
  text!: string;

}
