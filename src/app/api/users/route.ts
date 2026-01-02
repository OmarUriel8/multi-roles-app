import { auth } from '@/auth';
import { hashPassword, prisma } from '@/lib';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const createUserSchema = z.object({
	email: z.string().email(),
	password: z.string().min(6),
	name: z.string(),
	roleIds: z.array(z.string()).optional(),
	active: z.boolean(),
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
		const activeOnly = searchParams.get('active') === 'true';
		const where = activeOnly ? { active: true } : {};

		const users = await prisma.user.findMany({
			where,
			include: {
				roles: {
					include: {
						role: true,
					},
				},
			},
			orderBy: {
				createdAt: 'desc',
			},
			take: limit,
			skip: offset,
		});

		const totalCount = await prisma.user.count({ where: where });
		const totalPages = Math.ceil(totalCount / limit);

		return NextResponse.json({
			totalCount,
			totalPages,
			users,
		});
	} catch (error) {
		console.error('Error al listar usuarios:', error);
		return NextResponse.json({ error: 'Error al listar usuarios' }, { status: 500 });
	}
}

export async function POST(request: NextRequest) {
	try {
		const session = await auth();

		if (!session?.user) {
			return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
		}

		const body = await request.json();
		const validatedData = createUserSchema.parse(body);

		const hashedPassword = await hashPassword(validatedData.password);

		const user = await prisma.user.create({
			data: {
				email: validatedData.email,
				password: hashedPassword,
				name: validatedData.name,
				active: validatedData.active,
				roles: validatedData.roleIds
					? {
							create: validatedData.roleIds.map((roleId) => ({
								roleId,
							})),
					  }
					: undefined,
			},
			include: {
				roles: {
					include: {
						role: true,
					},
				},
			},
		});

		const { password, ...userWithoutPassword } = user;

		return NextResponse.json(userWithoutPassword, { status: 201 });
	} catch (error) {
		if (error instanceof z.ZodError) {
			return NextResponse.json(
				{ error: 'Datos inválidos', details: error.issues },
				{ status: 400 }
			);
		}

		if (error && typeof error === 'object' && 'code' in error && error.code === 'P2002') {
			return NextResponse.json({ error: 'El email ya está en uso' }, { status: 409 });
		}

		console.error('Error al crear usuario:', error);
		return NextResponse.json({ error: 'Error al crear usuario' }, { status: 500 });
	}
}
