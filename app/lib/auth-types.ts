export type Role = "admin" | "user" |"author";
export type Status = "pending" | "approved" | "rejected";
export interface User {
  id: number;
  name: string;
  email: string;
  role: Role | null;
  status: Status;
}
export interface LoginResponse {
  access_token: string;
  token_type: string;
  expires_in: number;
  user: User;
}
export interface FormState {
  error?: string;
  message?: string;
}
