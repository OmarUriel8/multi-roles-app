import { auth } from '@/auth';
import { prisma } from '@/lib';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const createRoleSchema = z.object({
	name: z.string().min(1),
	description: z.string().optional(),
	permissionIds: z.array(z.string()).optional(),
});

export async function GET(request: NextRequest) {
	try {
		const session = await auth();

		if (!session?.user) {
			return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
		}

		const { searchParams } = new URL(request.url);

		const limitParam = searchParams.get('limit');
		const offsetParam = searchParams.get('offset');

		let limit = Number(limitParam);
		let offset = Number(offsetParam);

		if (!Number.isFinite(limit) || limit < 1) {
			limit = 12;
		}

		if (!Number.isFinite(offset) || offset < 0) {
			offset = 0;
		}

		const roles = await prisma.role.findMany({
			include: {
				permissions: {
					where: {
						permission: {
							active: true,
						},
					},
					include: {
						permission: true,
					},
				},
				users: {
					include: {
						user: {
							select: {
								id: true,
								email: true,
								name: true,
							},
						},
					},
				},
			},
			orderBy: {
				createdAt: 'desc',
			},
			take: limit,
			skip: offset,
		});

		const totalCount = await prisma.permission.count();
		const totalPages = Math.ceil(totalCount / limit);

		return NextResponse.json({
			totalCount,
			totalPages,
			roles,
		});
	} catch (error) {
		console.error('Error al listar roles:', error);
		return NextResponse.json({ error: 'Error al listar roles' }, { status: 500 });
	}
}

export async function POST(request: NextRequest) {
	try {
		const session = await auth();

		if (!session?.user) {
			return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
		}

		const body = await request.json();
		const validatedData = createRoleSchema.parse(body);

		const role = await prisma.role.create({
			data: {
				name: validatedData.name,
				description: validatedData.description,
				permissions: validatedData.permissionIds
					? {
							create: validatedData.permissionIds.map((permissionId) => ({
								permissionId,
							})),
					  }
					: undefined,
			},
			include: {
				permissions: {
					include: {
						permission: true,
					},
				},
			},
		});

		return NextResponse.json(role, { status: 201 });
	} catch (error) {
		if (error instanceof z.ZodError) {
			return NextResponse.json(
				{ error: 'Datos inválidos', details: error.issues },
				{ status: 400 }
			);
		}

		if (error && typeof error === 'object' && 'code' in error && error.code === 'P2002') {
			return NextResponse.json(
				{ error: 'El nombre del rol ya está en uso' },
				{ status: 409 }
			);
		}

		console.error('Error al crear rol:', error);
		return NextResponse.json({ error: 'Error al crear rol' }, { status: 500 });
	}
}
