export type UserStatus = "active" | "inactive";

export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  status: UserStatus;
  isAdmin: boolean;
  createdAt: Date;
  updatedAt: Date;
}
