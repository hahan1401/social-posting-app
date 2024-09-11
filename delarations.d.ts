import 'next-auth';
import { DefaultJWT } from 'next-auth/jwt';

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
  }
}

declare module 'next-auth/jwt' {
  interface JWT extends DefaultJWT {
    accessToken?: string;
    accessToken?: string;
    refreshToken?: string;
    expiresIn?: number;
    expiresAt?: number;
  }
}
