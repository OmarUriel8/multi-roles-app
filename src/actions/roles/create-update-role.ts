'use server';
import { Role } from '@/interfaces';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';

interface RoleData {
	name: string;
	description: string;
	permissionIds: string[];
}

export const createUpdateRole = async (data: RoleData, id: string) => {
	try {
		const { name, description, permissionIds, ...rest } = data;
		const body = { name, description, permissionIds };
		const url =
			id === 'new'
				? `${process.env.NEXTAUTH_URL}/api/roles`
				: `${process.env.NEXTAUTH_URL}/api/roles/${id}`;
		const methodFetch = id === 'new' ? 'POST' : 'PUT';

		const res = await fetch(url, {
			method: methodFetch,
			body: JSON.stringify(body),
			headers: {
				Cookie: (await cookies()).toString(),
			},
			cache: 'no-store',
		});

		if (!res.ok) {
			const { error } = await res.json().catch(() => null);
			throw new Error(error);
		}

		const role: Role = await res.json();

		revalidatePath('/admin/roles');
		revalidatePath(`/admin/roles/${role.id}`);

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
