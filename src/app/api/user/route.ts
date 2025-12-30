import { auth } from '@/auth';
import { hashPassword, prisma } from '@/lib';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const createUserSchema = z.object({
	email: z.string().email(),
	password: z.string().min(6),
	name: z.string().optional(),
	roleIds: z.array(z.string()).optional(),
});

export async function GET(request: NextRequest) {
	try {
		const session = await auth();

		if (!session?.user) {
			return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
		}

		const users = await prisma.user.findMany({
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
		});

		return NextResponse.json(users);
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
