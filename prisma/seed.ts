import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';

const seed = async () => {
	console.log('🌱 Iniciando seed...');

	// Limpiar datos existentes (opcional, comentar si quieres mantener datos)
	await prisma.rolePermission.deleteMany();
	await prisma.userRole.deleteMany();
	await prisma.permission.deleteMany();
	await prisma.role.deleteMany();
	await prisma.user.deleteMany();

	// Crear permisos
	const permissionData = [
		{ name: 'Acceso a Home', route: '/home', method: null },
		{ name: 'Acceso a Contactos', route: '/contactos', method: null },
		{ name: 'Acceso a Sobre Nosotros', route: '/sobre-nosotros', method: null },
		{ name: 'Acceso a Admin', route: '/admin', method: null },
		{ name: 'Gestión de Usuarios', route: '/admin/users', method: null },
		{ name: 'Gestión de Roles', route: '/admin/roles', method: null },
		{ name: 'Gestión de Permisos', route: '/admin/permissions', method: null },
	];

	const permissions = [];

	for (const perm of permissionData) {
		const existing = await prisma.permission.findFirst({
			where: {
				route: perm.route,
				method: perm.method,
			},
		});

		if (existing) {
			permissions.push(existing);
		} else {
			const created = await prisma.permission.create({
				data: {
					name: perm.name,
					route: perm.route,
					method: perm.method,
					active: true,
				},
			});
			permissions.push(created);
		}
	}

	console.log('✅ Permisos creados:', permissions.length);

	// Crear roles
	const adminRole = await prisma.role.upsert({
		where: { name: 'Administrador' },
		update: {},
		create: {
			name: 'Administrador',
			description: 'Rol con acceso completo al sistema',
			permissions: {
				create: permissions.map((perm) => ({
					permissionId: perm.id,
				})),
			},
		},
	});

	const userRole = await prisma.role.upsert({
		where: { name: 'Usuario' },
		update: {},
		create: {
			name: 'Usuario',
			description: 'Rol básico con acceso limitado',
			permissions: {
				create: [
					{ permissionId: permissions[0].id }, // /home
					{ permissionId: permissions[1].id }, // /contactos
				],
			},
		},
	});

	console.log('✅ Roles creados');

	// Crear usuarios
	const hashedPassword = await bcrypt.hash('admin123', 12);

	const adminUser = await prisma.user.upsert({
		where: { email: 'admin@example.com' },
		update: {},
		create: {
			email: 'admin@example.com',
			password: hashedPassword,
			name: 'Administrador',
			roles: {
				create: {
					roleId: adminRole.id,
				},
			},
		},
	});

	const userPassword = await bcrypt.hash('user123', 12);

	const regularUser = await prisma.user.upsert({
		where: { email: 'user@example.com' },
		update: {},
		create: {
			email: 'user@example.com',
			password: userPassword,
			name: 'Usuario Regular',
			roles: {
				create: {
					roleId: userRole.id,
				},
			},
		},
	});

	console.log('✅ Usuarios creados');
	console.log('📧 Admin: admin@example.com / admin123');
	console.log('📧 Usuario: user@example.com / user123');

	console.log('🎉 Seed completado exitosamente!');
};

seed()
	.catch((e) => {
		console.error('❌ Error en seed:', e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	});
