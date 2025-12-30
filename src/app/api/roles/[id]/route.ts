import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { prisma } from '@/lib';
import { auth } from '@/auth';

interface Segments {
	params: Promise<{ id: string }>;
}

const updateRoleSchema = z.object({
	name: z.string().min(1).optional(),
	description: z.string().optional(),
	permissionIds: z.array(z.string()).optional(),
});

export async function GET(request: NextRequest, { params }: Segments) {
	try {
		const session = await auth();

		if (!session?.user) {
			return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
		}

		const id = (await params).id;

		const role = await prisma.role.findUnique({
			where: { id },
			include: {
				permissions: {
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
		});

		if (!role) {
			return NextResponse.json({ error: 'Rol no encontrado' }, { status: 404 });
		}

		return NextResponse.json(role);
	} catch (error) {
		console.error('Error al obtener rol:', error);
		return NextResponse.json({ error: 'Error al obtener rol' }, { status: 500 });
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
		const validatedData = updateRoleSchema.parse(body);

		const updateData: any = {
			...(validatedData.name && { name: validatedData.name }),
			...(validatedData.description !== undefined && {
				description: validatedData.description,
			}),
		};

		// Si se proporcionan permissionIds, actualizar los permisos
		if (validatedData.permissionIds !== undefined) {
			// Eliminar permisos existentes
			await prisma.rolePermission.deleteMany({
				where: { roleId: id },
			});

			// Crear nuevos permisos
			if (validatedData.permissionIds.length > 0) {
				await prisma.rolePermission.createMany({
					data: validatedData.permissionIds.map((permissionId) => ({
						roleId: id,
						permissionId,
					})),
				});
			}
		}

		const role = await prisma.role.update({
			where: { id: id },
			data: updateData,
			include: {
				permissions: {
					include: {
						permission: true,
					},
				},
			},
		});

		return NextResponse.json(role);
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

		console.error('Error al actualizar rol:', error);
		return NextResponse.json({ error: 'Error al actualizar rol' }, { status: 500 });
	}
}

export async function DELETE(request: NextRequest, { params }: Segments) {
	try {
		const session = await auth();

		if (!session?.user) {
			return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
		}

		const id = (await params).id;
		await prisma.role.delete({
			where: { id },
		});

		return NextResponse.json({ message: 'Rol eliminado correctamente' });
	} catch (error) {
		console.error('Error al eliminar rol:', error);
		return NextResponse.json({ error: 'Error al eliminar rol' }, { status: 500 });
	}
}
