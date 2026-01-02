'use client';

import { signOut, useSession } from 'next-auth/react';
import { usePathname } from 'next/navigation';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';
import { Menu } from 'lucide-react';
import { NavLinks } from './NavLinks';

export const Navbar = () => {
	const { data: session } = useSession();
	const pathname = usePathname();

	if (!session) return null;

	return (
		<nav className="bg-white shadow-sm border-b">
			<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex flex-row justify-between items-center">
				{/* Menu Móvil (Visible solo en sm/md) */}
				<div className="lg:hidden">
					<Sheet>
						<SheetTrigger asChild>
							<Button variant="ghost" size="icon">
								<Menu className="h-5 w-5" />
							</Button>
						</SheetTrigger>
						<SheetContent side="left" className="w-62.5 sm:w-75">
							<SheetHeader>
								<SheetTitle className="text-left flex flex-col gap-2">Menú</SheetTitle>
							</SheetHeader>

							<div>
								<NavLinks
									classNameMenu="flex flex-col gap-2 mb-4"
									classNameUser="flex flex-col space-y-2 items-start"
									pathname={pathname}
									email={session.user.email}
								/>
							</div>
						</SheetContent>
					</Sheet>
				</div>
				<div className="hidden lg:flex lg:justify-between">
					<NavLinks
						classNameMenu="flex"
						classNameUser="flex items-center"
						pathname={pathname}
						email={session.user.email}
					/>
				</div>

				<div className="flex items-center">
					<span className="text-sm text-gray-700 mr-4">{session.user.email}</span>

					<Button
						variant="link"
						onClick={() => signOut({ callbackUrl: '/auth/login' })}
						className="text-sm text-red-500 hover:text-red-700 px-0 lg:px-4"
					>
						Cerrar Sesión
					</Button>
				</div>
			</div>
		</nav>
	);
};
