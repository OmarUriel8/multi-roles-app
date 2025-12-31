'use server';

import { PermissionsResponse } from '@/interfaces';
import { cookies } from 'next/headers';

interface Props {
	activeOnly?: boolean;
	page?: number;
	limit?: number;
}

export const getPermissionsPagination = async ({
	activeOnly = false,
	page = 0,
	limit = 10,
}: Props) => {
	try {
		if (isNaN(Number(page))) page = 1;
		if (page < 1) page = 1;

		if (isNaN(Number(limit))) limit = 12;
		if (limit < 1) limit = 12;

		const params = new URLSearchParams();

		params.append('limit', limit.toString());
		if (page > 0) {
			params.append('offset', ((page - 1) * limit).toString());
		}
		if (activeOnly) {
			params.append('active', 'true');
		}

		const res = await fetch(
			`${process.env.NEXTAUTH_URL}/api/permissions?${params.toString()}`,
			{
				method: 'GET',
				headers: {
					Cookie: (await cookies()).toString(),
				},
				cache: 'no-store',
			}
		);

		if (!res.ok) {
			const { error } = await res.json().catch(() => null);
			throw new Error(error);
		}

		const { permissions, totalCount, totalPages }: PermissionsResponse = await res.json();

		return {
			ok: true,
			permissions,
			totalCount,
			totalPages,
			message: '',
		};
	} catch (error: any) {
		console.log(error);

		return {
			ok: false,
			message: error.message,
			permissions: [],
			totalCount: 0,
			totalPages: 0,
		};
	}
};
