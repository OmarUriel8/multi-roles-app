import { auth } from '@/auth';
import { hashPassword, prisma } from '@/lib';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const updateUserSchema = z.object({
	email: z.email().optional(),
	password: z.string().min(6).optional(),
	name: z.string().optional(),
	roleIds: z.array(z.string()).optional(),
	active: z.boolean().optional(),
});

interface Segments {
	params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, { params }: Segments) {
	try {
		const session = await auth();

		if (!session?.user) {
			return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
		}

		const id = (await params).id;

		const user = await prisma.user.findUnique({
			where: { id },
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

		if (!user) {
			return NextResponse.json({ error: 'Usuario no encontrado' }, { status: 404 });
		}

		const { password, ...userWithoutPassword } = user;

		return NextResponse.json(userWithoutPassword);
	} catch (error) {
		console.error('Error al obtener usuario:', error);
		return NextResponse.json({ error: 'Error al obtener usuario' }, { status: 500 });
	}
}

export async function PUT(request: NextRequest, { params }: Segments) {
	try {
		const session = await auth();

		if (!session?.user) {
			return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
		}

		const id = (await params).id;

		const body = await request.json();
		const validatedData = updateUserSchema.parse(body);

		// Si se proporciona password, hashearlo
		const updateData: any = {
			...(validatedData.email && { email: validatedData.email }),
			...(validatedData.name !== undefined && { name: validatedData.name }),
			...(validatedData.active !== undefined && { active: validatedData.active }),
		};

		if (validatedData.password) {
			updateData.password = await hashPassword(validatedData.password);
		}

		// Si se proporcionan roleIds, actualizar los roles
		if (validatedData.roleIds !== undefined) {
			// Eliminar roles existentes
			await prisma.userRole.deleteMany({
				where: { userId: id },
			});

			// Crear nuevos roles
			if (validatedData.roleIds.length > 0) {
				await prisma.userRole.createMany({
					data: validatedData.roleIds.map((roleId) => ({
						userId: id,
						roleId,
					})),
				});
			}
		}

		const user = await prisma.user.update({
			where: { id },
			data: updateData,
			include: {
				roles: {
					include: {
						role: true,
					},
				},
			},
		});

		const { password, ...userWithoutPassword } = user;

		return NextResponse.json(userWithoutPassword);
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

		console.error('Error al actualizar usuario:', error);
		return NextResponse.json({ error: 'Error al actualizar usuario' }, { status: 500 });
	}
}

export async function DELETE(
	request: NextRequest,
	{ params }: { params: { id: string } }
) {
	try {
		const session = await auth();

		if (!session?.user) {
			return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
		}

		// No permitir eliminar el propio usuario
		if (session.user.id === params.id) {
			return NextResponse.json(
				{ error: 'No puedes eliminar tu propio usuario' },
				{ status: 400 }
			);
		}

		await prisma.user.delete({
			where: { id: params.id },
		});

		return NextResponse.json({ message: 'Usuario eliminado correctamente' });
	} catch (error) {
		console.error('Error al eliminar usuario:', error);
		return NextResponse.json({ error: 'Error al eliminar usuario' }, { status: 500 });
	}
}
