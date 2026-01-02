'use server';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';

export const deleteRoleById = async (id: string) => {
	try {
		const res = await fetch(`${process.env.NEXTAUTH_URL}/api/roles/${id}`, {
			method: 'DELETE',
			headers: {
				Cookie: (await cookies()).toString(),
			},
			cache: 'no-store',
		});

		if (!res.ok) {
			const { error } = await res.json().catch(() => null);

			throw new Error(error);
		}

		const { message } = await res.json();

		revalidatePath('admin/roles');
		return {
			ok: true,
			message,
		};
	} catch (error: any) {
		console.log(error);
		return {
			ok: false,
			message: error.message,
		};
	}
};
