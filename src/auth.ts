import NextAuth, { CredentialsSignin } from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { getUserByEmail } from './actions';
import { verifyPassword } from './lib/auth/verify-password';

const EXPIRES = 1 * 60 * 60; // 1 hora

class InvalidLoginError extends CredentialsSignin {
	code = '';
	constructor(code: string) {
		super();
		this.code = code;
	}
}

export const { handlers, signIn, signOut, auth } = NextAuth({
	session: {
		strategy: 'jwt', // Obligatorio para controlar expiración
		maxAge: EXPIRES,
	},
	jwt: {
		maxAge: EXPIRES,
	},
	providers: [
		Credentials({
			name: 'Credentials',
			credentials: {
				email: { label: 'Email', type: 'email' },
				password: { label: 'Password', type: 'password' },
			},
			async authorize(credentials) {
				if (!credentials?.email || !credentials?.password) {
					return null;
				}

				const user = await getUserByEmail(credentials.email as string);

				if (!user) {
					return null;
				}

				const isValid = await verifyPassword(
					credentials.password as string,
					user.password
				);

				if (!isValid) {
					return null;
				}

				return {
					id: user.id,
					email: user.email,
					name: user.name,
				};
			},
		}),
	],

	// pages: {
	// 	signIn: '/auth/login',
	// 	newUser: '/auth/new-acount',
	// },
	callbacks: {
		jwt({ token, user }) {
			if (user) {
				token.data = user;
				token.expires = Date.now() + EXPIRES * 1000;
			}

			const expires: number = Number(token.expires);

			// Si el token ya expiró → sesión fuera
			if (Date.now() > expires) {
				return null;
			}
			return token;
		},
		session({ session, token, user }) {
			session.user = token.data as any;
			return session;
		},
	},
});
