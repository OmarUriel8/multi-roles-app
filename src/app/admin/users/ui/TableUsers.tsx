import { Table, TableBody, TableHead, TableHeader, TableRow } from '@/components';
import { User } from '@/interfaces';
import { TableRowUsers } from './TableRowUsers';

interface Props {
	users: User[];
}

export const TableUsers = ({ users }: Props) => {
	return (
		<div className="min-h-75 max-h-75 overflow-y-auto">
			<Table className="min-w-full">
				<TableHeader>
					<TableRow className="bg-gray-50">
						<TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Usuario
						</TableHead>
						<TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Nombre
						</TableHead>
						<TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Role Asignado
						</TableHead>
						<TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Estado
						</TableHead>

						<TableHead className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
							Acciones
						</TableHead>
					</TableRow>
				</TableHeader>

				<TableBody className="bg-white">
					{users.map((user) => (
						<TableRowUsers key={user.id} user={user} />
					))}
				</TableBody>
			</Table>
		</div>
	);
};
