import { auth } from '@/auth';
import { prisma } from '@/lib';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';

const createPermissionSchema = z.object({
	name: z.string().min(1),
	route: z.string().min(1),
	method: z.string().optional(),
	active: z.boolean().optional().default(true),
});

export async function GET(request: NextRequest) {
	try {
		const session = await auth();

		if (!session?.user) {
			return NextResponse.json(
				{
					error: 'No autorizado',
				},
				{
					status: 401,
				}
			);
		}

		const { searchParams } = new URL(request.url);
		const activeOnly = searchParams.get('active') === 'true';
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

		const where = activeOnly ? { active: true } : {};

		const permissions = await prisma.permission.findMany({
			where,
			include: {
				roles: {
					include: {
						role: {
							select: {
								id: true,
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

		const totalCount = await prisma.permission.count({ where: where });
		const totalPages = Math.ceil(totalCount / limit);

		return NextResponse.json({
			totalCount,
			totalPages,
			permissions,
		});
	} catch (error) {
		console.error('Error al listar permisos:', error);
		return NextResponse.json({ error: 'Error al listar permisos' }, { status: 500 });
	}
}

export async function POST(request: NextRequest) {
	try {
		const session = await auth();

		if (!session?.user) {
			return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
		}

		const body = await request.json();
		const validateData = createPermissionSchema.parse(body);

		const permission = await prisma.permission.create({
			data: {
				name: validateData.name,
				route: validateData.route,
				method: validateData.method,
				active: validateData.active,
			},
		});

		return NextResponse.json(permission, { status: 201 });
	} catch (error) {
		if (error instanceof z.ZodError) {
			return NextResponse.json(
				{ error: 'Datos inválidos', details: error.issues },
				{ status: 400 }
			);
		}

		if (error && typeof error === 'object' && 'code' in error && error.code === 'P2002') {
			return NextResponse.json(
				{ error: 'Ya existe un permiso con esta ruta y método' },
				{ status: 409 }
			);
		}

		console.error('Error al crear permiso:', error);
		return NextResponse.json({ error: 'Error al crear permiso' }, { status: 500 });
	}
}
