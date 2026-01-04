export interface User {
  id: string;
  email: string;
  role: 'JOBSEEKER' | 'EMPLOYER' | 'ADMIN';
  firstName: string;
  lastName: string;
  profilePicture?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  user: User;
}

export interface RegisterRequest {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  role: 'JOBSEEKER';
}

export interface RegisterResponse {
  user: User;
  message: string;
}
