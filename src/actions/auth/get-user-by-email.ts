'use server';

import { prisma } from '@/lib/prisma';

export const getUserByEmail = async (email: string) => {
	return prisma.user.findUnique({
		where: { email },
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
};
