'use server';

import { Permission } from '@/interfaces';
import { cookies } from 'next/headers';

export const getPermissionById = async (id: string) => {
	try {
		if (id === 'new') {
			return {
				ok: true,
			};
		}

		const res = await fetch(`${process.env.NEXTAUTH_URL}/api/permissions/${id}`, {
			method: 'GET',
			headers: {
				Cookie: (await cookies()).toString(),
			},
			cache: 'no-store',
		});

		if (!res.ok) {
			const { error } = await res.json().catch(() => null);
			throw new Error(error);
		}

		const data: Permission = await res.json();

		return {
			ok: true,
			data,
			message: '',
		};
	} catch (error: any) {
		console.log(error);

		return {
			ok: false,
			message: error.message,
		};
	}
};
