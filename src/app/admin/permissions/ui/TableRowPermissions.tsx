'use client';
import { updateStatusPermission } from '@/actions/permissions/update-status-permission';
import { Button, TableCell, TableRow, TooltipButton } from '@/components';
import { Permission } from '@/interfaces';
import { CircleCheckBig, CircleX, Edit } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';

interface Props {
	permission: Permission;
}
export const TableRowPermissions = ({ permission }: Props) => {
	const [isLoading, setIsLoading] = useState(false);

	const handleChangeStatus = async (id: string, isActive: boolean) => {
		setIsLoading(true);

		const { ok, message } = await updateStatusPermission(isActive, id);

		ok
			? toast.success(`Permiso ${isActive ? 'activado' : 'desactivado'}`)
			: toast.error(`${message}`);
		setIsLoading(false);
	};

	return (
		<TableRow>
			{/* Nombre */}
			<TableCell className="px-6 py-4 whitespace-nowrap">
				<div className="text-sm font-medium text-gray-900">{permission.name}</div>
			</TableCell>

			{/* Ruta */}
			<TableCell className="px-6 py-4 whitespace-nowrap">
				<code className="text-sm bg-gray-100 px-2 py-1 rounded text-gray-600">
					{permission.route}
				</code>
			</TableCell>

			{/* Método */}
			<TableCell className="px-6 py-4 whitespace-nowrap">
				<span
					className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
        ${
					!permission.method
						? 'bg-gray-100 text-gray-800'
						: permission.method === 'GET'
						? 'bg-blue-100 text-blue-800'
						: permission.method === 'POST'
						? 'bg-green-100 text-green-800'
						: permission.method === 'PUT'
						? 'bg-yellow-100 text-yellow-800'
						: permission.method === 'DELETE'
						? 'bg-red-100 text-red-800'
						: 'bg-gray-100 text-gray-800'
				}`}
				>
					{permission.method || 'ANY'}
				</span>
			</TableCell>

			{/* Estado */}
			<TableCell className="px-6 py-4 whitespace-nowrap">
				<span
					className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
						permission.active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
					}`}
				>
					{permission.active ? 'Activo' : 'Inactivo'}
				</span>
			</TableCell>

			{/* Roles */}
			<TableCell className="px-6 py-4 whitespace-nowrap">
				<div className="text-sm text-gray-500">{permission.roles?.length}</div>
			</TableCell>

			{/* Acciones */}
			<TableCell className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
				<Link
					href={`/admin/permissions/${permission.id}`}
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

				{permission.active ? (
					<TooltipButton title="Desactivar permiso">
						<Button
							variant="ghost"
							size="icon"
							className="hover:bg-transparent hover:dark:bg-transparent"
							onClick={() => handleChangeStatus(permission.id, false)}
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
							onClick={() => handleChangeStatus(permission.id, true)}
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
