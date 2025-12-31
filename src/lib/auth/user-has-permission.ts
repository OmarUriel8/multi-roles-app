'use server';
import { getUserPermissions } from '@/actions';

export const userHasPermission = async (
	userId: string,
	route: string,
	method?: string
): Promise<boolean> => {
	const permissions = await getUserPermissions(userId);

	return permissions.some((perm) => {
		const routeMath = perm.route === route || route.startsWith(perm.route);
		const methodMatch = !perm.method || !method || perm.method === method;

		return routeMath && methodMatch;
	});
};
