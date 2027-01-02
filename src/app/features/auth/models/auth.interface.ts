export type TUserRole = 'admin' | 'moderator' | 'user';

export interface IAuth {
  username: string;
  password: string;
}

export interface IAuthResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  role: TUserRole;
  accessToken: string;
  refreshToken: string;
}

export interface IAuthUser {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  role: TUserRole;
}

export interface IRefreshToken {
  refreshToken: string;
  expiresInMins: number;
}

export interface IRefreshResponse {
  accessToken: string;
  refreshToken: string;
}