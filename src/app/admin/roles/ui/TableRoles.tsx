import { Role } from '@/interfaces';

import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/components';
import { TableRowRole } from './TableRowRole';

interface Props {
	roles: Role[];
}
export const TableRoles = ({ roles }: Props) => {
	return (
		<div className="min-h-75 max-h-75 overflow-y-auto">
			<Table className="min-w-full">
				<TableHeader>
					<TableRow className="bg-gray-50">
						<TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Nombre
						</TableHead>
						<TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Descripción
						</TableHead>
						<TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Usuarios
						</TableHead>
						<TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Permisos
						</TableHead>
						<TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Acciones
						</TableHead>
					</TableRow>
				</TableHeader>

				<TableBody className="bg-white">
					{roles.map((role) => (
						<TableRowRole key={role.id} role={role} />
					))}
				</TableBody>
			</Table>
		</div>
	);
};
