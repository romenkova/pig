import { betterAuth } from 'better-auth';
import { drizzleAdapter } from 'better-auth/adapters/drizzle';
import { db } from '../db/db';
import * as schema from '@schema';
import { anonymous, emailOTP } from 'better-auth/plugins';
import { nextCookies } from 'better-auth/next-js';
import { sendOtpEmail } from '../emails/send-otp-email';
import { transferItemsToUser } from '../db/item/transfer-to-user';

export const auth = betterAuth({
  secret: process.env.BETTER_AUTH_SECRET,
  database: drizzleAdapter(db, {
    provider: 'pg',
    schema,
  }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [
    emailOTP({
      async sendVerificationOTP({ email, otp, type }) {
        if (type === 'sign-in') {
          sendOtpEmail(otp, email);
        } else if (type === 'email-verification') {
          // Send the OTP for email verification
        } else {
          // Send the OTP for password reset
        }
      },
    }),
    anonymous({
      onLinkAccount: async ({ anonymousUser, newUser }) => {
        console.log({ anonymousUser, newUser });
        transferItemsToUser(anonymousUser.user.id, newUser.user.id);
      },
    }),
    nextCookies(),
  ],
});
