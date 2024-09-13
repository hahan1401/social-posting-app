import dayjs from 'dayjs';
import memoize from 'memoize';
import NextAuth, { User } from 'next-auth';
import { AdapterUser } from 'next-auth/adapters';
import { JWT } from 'next-auth/jwt';
import Google, { GoogleProfile } from 'next-auth/providers/google';
import { handleLoginSuccess, refreshToken } from './api/auth';

const handeRefreshToken = memoize(async (token: JWT): Promise<JWT> => {
  const data = await refreshToken(token.refreshToken ?? '');
  if (data.responseData) {
    return {
      ...token,
      accessToken: data.responseData.data.accessToken,
      refreshToken: data.responseData.data.refreshToken,
      expiresAt: data.responseData.data.expiresAt,
      expiresIn: data.responseData.data.expiresIn,
    };
  }
  return {
    ...token,
    error: 'Refresh access token error',
  };
});

export const { handlers, auth, signIn, signOut } = NextAuth({
  callbacks: {
    async jwt({
      token,
      user,
      trigger,
    }: {
      token: JWT;
      user: User | AdapterUser;
      trigger?: 'signIn' | 'signUp' | 'update';
    }) {
      if (trigger === 'signIn') {
        token.accessToken = user.accessToken;
        token.refreshToken = user.refreshToken;
        token.expiresIn = user.expiresIn;
        token.expiresAt = user.expiresAt;
        token.avatarUrl = user.avatarUrl;
        return token;
      }
      // return token if token still has more than 1 hour to live
      if (dayjs().valueOf() < (token.expiresAt ?? 0) - 1000 * 60 * 60) {
        return token;
      }

      return await handeRefreshToken(token);
    },
    session({ session, token }) {
      session.user.accessToken = token.accessToken;
      session.user.refreshToken = token.refreshToken;
      session.user.expiresIn = token.expiresIn;
      session.user.expiresAt = token.expiresAt;
      session.user.avatarUrl = token.avatarUrl;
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
        const user = {
          email: profile.email,
          name: profile.name,
          accessToken: token.access_token,
          refreshToken: token.refresh_token,
          expiresIn: token.expires_in,
          expiresAt: token.expires_at,
          avatarUrl: profile.picture,
        };

        const data = await handleLoginSuccess(user);

        return data.responseData?.data as GoogleProfile;
      },
    }),
  ],
});
