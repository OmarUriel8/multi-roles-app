import { auth } from '@/auth';
import { userHasPermission } from '../auth/user-has-permission';

export const checkPermission = async (
	route: string,
	method?: string
): Promise<boolean> => {
	const session = await auth();

	if (!session?.user?.id) {
		return false;
	}

	return userHasPermission(session.user.id, route, method);
};
