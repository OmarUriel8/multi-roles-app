import { checkPermission } from './check-permission';

export async function requirePermission(route: string, method?: string): Promise<void> {
	const hasAccess = await checkPermission(route, method);

	if (!hasAccess) {
		throw new Error('No tienes permiso para acceder a este recurso');
	}
}
