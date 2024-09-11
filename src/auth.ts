import NextAuth, { User } from 'next-auth';
import { AdapterUser } from 'next-auth/adapters';
import { JWT } from 'next-auth/jwt';
import Google, { GoogleProfile } from 'next-auth/providers/google';

export const { handlers, auth, signIn, signOut } = NextAuth({
  callbacks: {
    async jwt({
      token,
      user,
      trigger,
    }: {
      token: JWT;
      user: (User | AdapterUser) & { token?: string };
      trigger?: 'signIn' | 'signUp' | 'update';
    }) {
      if (trigger === 'signIn') {
        token.accessToken = user.token;
        token.refreshToken = user.refreshToken;
        token.expiresIn = user.expiresIn;
        token.expiresAt = user.expiresAt;
      }
      return token;
    },
    session({ session, token }) {
      session.user.accessToken = token.accessToken;
      session.user.refreshToken = token.refreshToken;
      session.user.expiresIn = token.expiresIn;
      session.user.expiresAt = token.expiresAt;
      return session;
    },
  },
  pages: {
    signIn: '/login',
  },
  providers: [
    Google({
      authorization: {
        params: {
          prompt: 'consent',
          access_type: 'offline',
          response_type: 'code',
        },
      },
      async profile(profile: GoogleProfile, token) {
        return {
          email: profile.email,
          id: profile.id,
          name: profile.name,
          token: token.access_token,
          refreshToken: token.refresh_token,
          expiresIn: token.expires_in,
          expiresAt: token.expires_at,
        } as User;
      },
    }),
  ],
});
