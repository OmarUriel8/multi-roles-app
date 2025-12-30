import { auth } from '@/auth';
import { prisma } from '@/lib';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

const updatePermissionSchema = z.object({
	name: z.string().min(1).optional(),
	route: z.string().min(1).optional(),
	method: z.string().optional(),
	active: z.boolean().optional(),
});

interface Segments {
	params: Promise<{ id: string }>;
}
export async function GET(request: NextRequest, { params }: Segments) {
	try {
		const session = await auth();
		const id = (await params).id;

		if (!session?.user) {
			return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
		}

		const permission = await prisma.permission.findUnique({
			where: { id },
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
		});

		if (!permission) {
			return NextResponse.json({ error: 'Permiso no encontrado' }, { status: 404 });
		}

		return NextResponse.json(permission);
	} catch (error) {
		console.error('Error al obtener permiso:', error);
		return NextResponse.json({ error: 'Error al obtener permiso' }, { status: 500 });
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
		const validatedData = updatePermissionSchema.parse(body);

		const updateData: any = {
			...(validatedData.name && { name: validatedData.name }),
			...(validatedData.route && { route: validatedData.route }),
			...(validatedData.method !== undefined && { method: validatedData.method }),
			...(validatedData.active !== undefined && { active: validatedData.active }),
		};

		const permission = await prisma.permission.update({
			where: { id },
			data: updateData,
		});

		return NextResponse.json(permission);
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

		console.error('Error al actualizar permiso:', error);
		return NextResponse.json({ error: 'Error al actualizar permiso' }, { status: 500 });
	}
}

export async function DELETE(request: NextRequest, { params }: Segments) {
	try {
		const session = await auth();

		if (!session?.user) {
			return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
		}

		const id = (await params).id;
		await prisma.permission.delete({
			where: { id },
		});

		return NextResponse.json({ message: 'Permiso eliminado correctamente' });
	} catch (error) {
		console.error('Error al eliminar permiso:', error);
		return NextResponse.json({ error: 'Error al eliminar permiso' }, { status: 500 });
	}
}
