export enum Role {
  Admin = 1,
  User = 2,
  Manager = 3
}

export interface User {
    id: number;
    name: string;
    email: string;
    password: string;
    role: Role;
}