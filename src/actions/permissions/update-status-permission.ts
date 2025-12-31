'use server';
import { Permission } from '@/interfaces';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';

export const updateStatusPermission = async (active: boolean, id: string) => {
	try {
		const body = {
			active,
		};
		const res = await fetch(`${process.env.NEXTAUTH_URL}/api/permissions/${id}/status`, {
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

		const permission: Permission = await res.json();

		revalidatePath('admin/permissions');
		revalidatePath(`admin/permissions/${permission.id}`);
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
