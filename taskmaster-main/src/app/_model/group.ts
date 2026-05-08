import { Member } from './member';

export class Group {
  id: number;
  name: string;
  date_creation: String;
  members: number[];
  admin: number;

  constructor(id: number, name: string, date_creation: String,  members: number[], admin: number) {
    this.id = id;
    this.name = name;
    this.date_creation = date_creation ;
    this.members = members;
    this.admin = admin;
  }
}
