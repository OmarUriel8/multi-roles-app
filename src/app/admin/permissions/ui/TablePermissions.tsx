import { Permission } from '@/interfaces';
import { TableRowPermissions } from './TableRowPermissions';
import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/components';

interface Props {
	permissions: Permission[];
}
export const TablePermissions = ({ permissions }: Props) => {
	return (
		<div className="min-h-75 max-h-75 overflow-y-auto">
			<Table className="min-w-full">
				<TableHeader>
					<TableRow className="bg-gray-50">
						<TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Nombre
						</TableHead>
						<TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Ruta
						</TableHead>
						<TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Método
						</TableHead>
						<TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Estado
						</TableHead>
						<TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Roles Asignados
						</TableHead>
						<TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Acciones
						</TableHead>
					</TableRow>
				</TableHeader>

				<TableBody className="bg-white">
					{permissions.map((permission) => (
						<TableRowPermissions key={permission.id} permission={permission} />
					))}
				</TableBody>
			</Table>
		</div>
	);
};
