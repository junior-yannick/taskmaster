export class Task {

  id : number ;
  name : string ;
  description: string ;
  dueDate : string ;
  status : string ;
  groupId : number ;
  assignedMembers: number[];
  admin: number;

  constructor(id: number, name: string, description: string, dueDate: string, status: string, groupId: number, assignedMember: number[], admin: number) {
    this.id = id ;
    this.name = name ;
    this.description = description;
    this.dueDate = dueDate;
    this.status = status;
    this.groupId = groupId;
    this.assignedMembers = assignedMember;
    this.admin = admin;
  }
}
