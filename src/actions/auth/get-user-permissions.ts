'use server';
import { Permission } from '@/interfaces';
import { prisma } from '@/lib/prisma';

export const getUserPermissions = async (userId: string): Promise<Permission[]> => {
	const user = await prisma.user.findUnique({
		where: { id: userId },
		include: {
			roles: {
				include: {
					role: {
						include: {
							permissions: {
								include: {
									permission: true,
								},
							},
						},
					},
				},
			},
		},
	});

	if (!user) return [];

	const permissionsMap = new Map<string, Permission>();

	user.roles.forEach((userRole) => {
		userRole.role.permissions.forEach((rolePermision) => {
			const perm = rolePermision.permission;

			if (perm.active) {
				permissionsMap.set(perm.id, perm);
			}
		});
	});

	return Array.from(permissionsMap.values());
};
