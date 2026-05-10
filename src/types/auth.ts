export interface RegisterFormData {
  name: string;
  email: string;
  password: string;
}

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  createdAt: string;
}