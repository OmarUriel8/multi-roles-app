'use client';

import { signOut } from 'next-auth/react';
import Link from 'next/link';
import { Button } from '../ui/button';

interface Props {
	pathname: string;
	email: string;
	classNameMenu?: string;
	classNameUser?: string;
}
export const NavLinks = ({ pathname, email, classNameMenu, classNameUser }: Props) => {
	return (
		<div className="flex flex-col flex-1 px-4 lg:flex-row lg:justify-between h-full ">
			<div className="flex">
				<div className={`flex space-x-8 ${classNameMenu}`}>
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
		</div>
	);
};
