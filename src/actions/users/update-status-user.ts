'use server';
import { User } from '@/interfaces';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';

export const updateStatusUser = async (active: boolean, id: string) => {
	try {
		const body = {
			active,
		};
		const res = await fetch(`${process.env.NEXTAUTH_URL}/api/users/${id}/status`, {
			method: 'PUT',
			body: JSON.stringify(body),
			headers: {
				'Content-type': 'application/json',
				Cookie: (await cookies()).toString(),
			},
			cache: 'no-store',
		});

		if (!res.ok) {
			const { error } = await res.json().catch(() => null);

			throw new Error(error);
		}

		const user: User = await res.json();

		revalidatePath('admin/users');
		revalidatePath(`admin/users/${user.id}`);
		return {
			ok: true,
		};
	} catch (error: any) {
		console.log(error);
		return {
			ok: false,
			message: error.message,
		};
	}
};
