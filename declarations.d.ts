import 'next-auth';
import { DefaultJWT } from 'next-auth/jwt';
import en from './messages/en.json';

type Messages = typeof en;

declare module 'next-auth' {
  interface User {
    id?: string;
    name?: string | null;
    email?: string | null;
    image?: string | null;
    dashboardAccess?: boolean;
    accessToken?: string;
    refreshToken?: string;
    expiresIn?: number;
    expiresAt?: number;
    avatarUrl?: string;
  }
}

declare module 'next-auth/jwt' {
  interface JWT extends DefaultJWT {
    accessToken?: string;
    accessToken?: string;
    refreshToken?: string;
    expiresIn?: number;
    expiresAt?: number;
    avatarUrl?: string;
  }
}

declare global {
  // Use type safe message keys with `next-intl`
  interface IntlMessages extends Messages {}
}
