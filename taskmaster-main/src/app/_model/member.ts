export class Member {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  telephone: string;
  address: string;
  password: string;
  selected: boolean;
  role: string;

  constructor(id: number, firstName: string, lastName: string, email: string, telephone: string, address: string, password: string, selected: boolean = false, role: string) {
    this.id = id;
    this.firstName = firstName;
    this.lastName = lastName;
    this.email = email;
    this.telephone = telephone;
    this.address = address;
    this.password = password;
    this.selected = selected;
    this.role = role;
  }
}
