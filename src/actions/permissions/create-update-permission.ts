'use server';

import { Permission } from '@/interfaces';
import { revalidatePath } from 'next/cache';
import { cookies } from 'next/headers';

interface PermissionData {
	name: string;
	route: string;
	method?: string;
	active: boolean;
}

export const createUpdatePermission = async (data: PermissionData, id: string) => {
	try {
		const { name, route, method, active, ...rest } = data;
		const body = { name, route, method, active };
		const url =
			id === 'new'
				? `${process.env.NEXTAUTH_URL}/api/permissions`
				: `${process.env.NEXTAUTH_URL}/api/permissions/${id}`;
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

		const permission: Permission = await res.json();

		revalidatePath('/admin/permission');
		revalidatePath(`/admin/permission/${permission.id}`);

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
