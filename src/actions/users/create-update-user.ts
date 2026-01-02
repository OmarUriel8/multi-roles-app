'use server';
import { User } from '@/interfaces';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';

interface UserData {
	name: string;
	email: string;
	password?: string;
	roleIds: string[];
	active: boolean;
}
export const createUpdateUser = async (data: UserData, id: string) => {
	try {
		const { name, email, password, roleIds, active, ...rest } = data;
		const body = { name, email, password, roleIds, active };
		const url =
			id === 'new'
				? `${process.env.NEXTAUTH_URL}/api/users`
				: `${process.env.NEXTAUTH_URL}/api/users/${id}`;
		const methodFetch = id === 'new' ? 'POST' : 'PUT';
		console.log({ roleIds });
		const res = await fetch(url, {
			method: methodFetch,
			body: JSON.stringify(body),
			headers: {
				'Content-Type': 'application/json',
				Cookie: (await cookies()).toString(),
			},
			cache: 'no-store',
		});

		if (!res.ok) {
			const { error } = await res.json().catch(() => null);
			throw new Error(error);
		}

		const user: User = await res.json();

		revalidatePath('/admin/users');
		revalidatePath(`/admin/users/${user.id}`);

		return {
			ok: true,
		};
	} catch (error: any) {
		return {
			ok: false,
			message: error.message,
		};
	}
};
