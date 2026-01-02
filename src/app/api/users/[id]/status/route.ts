import { auth } from '@/auth';
import { prisma } from '@/lib';
import { NextRequest, NextResponse } from 'next/server';
import z from 'zod';
interface Segments {
	params: Promise<{ id: string }>;
}

const updateUserSchema = z.object({
	active: z.boolean().optional(),
});

export async function PUT(request: NextRequest, { params }: Segments) {
	try {
		const session = await auth();
		if (!session?.user) {
			return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
		}

		const id = (await params).id;

		const body = await request.json();
		const validatedData = updateUserSchema.parse(body);

		const active = validatedData.active;

		const user = await prisma.user.update({
			where: { id },
			data: { active: active },
		});
		const { password, ...rest } = user;
		return NextResponse.json(rest);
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
