'use client';

import { useSession, signOut } from 'next-auth/react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '../ui/button';

export const Navbar = () => {
	const { data: session } = useSession();
	const pathname = usePathname();

	if (!session) return null;

	return (
		<nav className="bg-white shadow-sm border-b">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
				<div className="flex justify-between h-16">
					<div className="flex">
						<div className="flex space-x-8">
							<Link
								href="/home"
								className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
									pathname === '/home'
										? 'border-indigo-500 text-gray-900'
										: 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
								}`}
							>
								Home
							</Link>
							<Link
								href="/contactos"
								className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
									pathname === '/contactos'
										? 'border-indigo-500 text-gray-900'
										: 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
								}`}
							>
								Contactos
							</Link>
							<Link
								href="/sobre-nosotros"
								className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
									pathname === '/sobre-nosotros'
										? 'border-indigo-500 text-gray-900'
										: 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
								}`}
							>
								Sobre Nosotros
							</Link>
							<Link
								href="/admin"
								className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
									pathname?.startsWith('/admin')
										? 'border-indigo-500 text-gray-900'
										: 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
								}`}
							>
								Admin
							</Link>
						</div>
					</div>
					<div className="flex items-center">
						<span className="text-sm text-gray-700 mr-4">{session.user?.email}</span>
						<Button
							variant="link"
							onClick={() => signOut({ callbackUrl: '/auth/login' })}
							className="text-sm text-gray-500 hover:text-gray-700"
						>
							Cerrar Sesión
						</Button>
					</div>
				</div>
			</div>
		</nav>
	);
};
