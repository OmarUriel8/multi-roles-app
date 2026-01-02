'use client';
import { deleteRoleById } from '@/actions';
import { Button, TableCell, TableRow, TooltipButton } from '@/components';
import { Role } from '@/interfaces';
import { useRoleToDelete } from '@/stores';
import { CircleCheckBig, CircleX, Edit } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { toast } from 'sonner';

interface Props {
	role: Role;
}
export const TableRowRole = ({ role }: Props) => {
	const setOpenCloseDialog = useRoleToDelete((store) => store.setOpenCloseDialog);
	const setRoleToDelete = useRoleToDelete((store) => store.setRoleToDelete);

	const handleDelete = async () => {
		setRoleToDelete(role.id, role.name);
		setOpenCloseDialog(true);
	};

	return (
		<TableRow>
			{/* Nombre */}
			<TableCell className="px-6 py-4 whitespace-nowrap">
				<div className="text-sm font-medium text-gray-900">{role.name}</div>
			</TableCell>

			{/* Descripcion */}
			<TableCell className="px-6 py-4 whitespace-nowrap">
				<code className="text-sm text-gray-500">{role.description}</code>
			</TableCell>

			{/* Usuarios */}
			<TableCell className="px-6 py-4 whitespace-nowrap">
				<span className="text-sm text-gray-500">{role.users.length}</span>
			</TableCell>

			{/* Permisos */}
			<TableCell className="px-6 py-4 whitespace-nowrap">
				<div className="text-sm text-gray-500">{role.permissions.length}</div>
			</TableCell>

			{/* Acciones */}
			<TableCell className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
				<Link
					href={`/admin/roles/${role.id}`}
					className="text-indigo-600 hover:text-indigo-900 opacity-50"
				>
					<TooltipButton title="Editar role">
						<Button
							variant="ghost"
							size="icon"
							className="hover:bg-transparent hover:dark:bg-transparent"
						>
							<Edit className="h-4 w-4 text-cyan-500" />
						</Button>
					</TooltipButton>
				</Link>

				<TooltipButton title="Activar permiso">
					<Button
						variant="ghost"
						size="icon"
						className="hover:bg-transparent hover:dark:bg-transparent"
						onClick={() => handleDelete()}
					>
						<CircleX className="h-4 w-4 text-red-500" />
					</Button>
				</TooltipButton>
			</TableCell>
		</TableRow>
	);
};
