'use client';

import { updateStatusUser } from '@/actions';
import { Button, TableCell, TableRow, TooltipButton } from '@/components';
import { User } from '@/interfaces';
import { CircleCheckBig, CircleX, Edit } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';

interface Props {
	user: User;
}

export const TableRowUsers = ({ user }: Props) => {
	const [isLoading, setIsLoading] = useState(false);

	const handleChangeStatus = async (id: string, isActive: boolean) => {
		setIsLoading(true);

		const { ok, message } = await updateStatusUser(isActive, id);

		ok
			? toast.success(`Usuario ${isActive ? 'activado' : 'desactivado'}`)
			: toast.error(`${message}`);
		setIsLoading(false);
	};
	const roleName = user.roles!.length > 0 ? user.roles![0].role.name : 'Sin Role';

	return (
		<TableRow>
			{/* usuario - Email */}
			<TableCell className="px-6 py-4 whitespace-nowrap">
				<div className="text-sm font-medium text-gray-900">{user.email}</div>
			</TableCell>

			{/* Nombre */}
			<TableCell className="px-6 py-4 whitespace-nowrap">
				<div className="text-sm text-gray-500">{user.name}</div>
			</TableCell>

			{/* roles asignados */}
			<TableCell className="px-6 py-4 whitespace-nowrap">
				<div className="text-sm text-gray-500">{roleName}</div>
			</TableCell>

			{/* Estado */}
			<TableCell className="px-6 py-4 whitespace-nowrap">
				<span
					className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
						user.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
					}`}
				>
					{user.active ? 'Activo' : 'Inactivo'}
				</span>
			</TableCell>

			{/* Acciones */}
			<TableCell className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
				<Link
					href={`/admin/users/${user.id}`}
					className="text-indigo-600 hover:text-indigo-900 opacity-50"
				>
					<TooltipButton title="Editar permiso">
						<Button
							variant="ghost"
							size="icon"
							className="hover:bg-transparent hover:dark:bg-transparent"
						>
							<Edit className="h-4 w-4 text-cyan-500" />
						</Button>
					</TooltipButton>
				</Link>

				{user.active ? (
					<TooltipButton title="Desactivar permiso">
						<Button
							variant="ghost"
							size="icon"
							className="hover:bg-transparent hover:dark:bg-transparent"
							onClick={() => handleChangeStatus(user.id, false)}
							disabled={isLoading}
						>
							<CircleX className="h-4 w-4 text-red-500" />
						</Button>
					</TooltipButton>
				) : (
					<TooltipButton title="Activar permiso">
						<Button
							variant="ghost"
							size="icon"
							className="hover:bg-transparent hover:dark:bg-transparent"
							onClick={() => handleChangeStatus(user.id, true)}
							disabled={isLoading}
						>
							<CircleCheckBig className="h-4 w-4 text-green-500" />
						</Button>
					</TooltipButton>
				)}
			</TableCell>
		</TableRow>
	);
};
