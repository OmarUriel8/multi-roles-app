import { getRolesPagination } from '@/actions';
import { Button, Card, Pagination } from '@/components';
import Link from 'next/link';
import { TableRoles } from './ui/TableRoles';
import { RoleToDeleteDialog } from './ui/RoleToDeleteDialog';

export const metadata = {
	title: 'Gestion de Roles',
	description: 'Gestion de Roles',
};

interface Props {
	searchParams: Promise<{
		page: string;
		limit: string;
	}>;
}

export default async function RolesPage({ searchParams }: Props) {
	const limit = (await searchParams).limit ? parseInt((await searchParams).limit!) : 0;
	const page = (await searchParams).page ? parseInt((await searchParams).page!) : 0;

	const { roles, totalPages } = await getRolesPagination({
		page,
		limit,
	});

	return (
		<div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
			<RoleToDeleteDialog />

			<div className="max-w-7xl mx-auto">
				<div className="flex justify-between items-center mb-6">
					<div>
						<h1 className="text-3xl font-bold text-gray-900">Roles</h1>
						<p className="mt-1 text-sm text-gray-500">
							Gestiona los roles y sus permisos
						</p>
					</div>
					<Link href="/admin/roles/new">
						<Button>Crear Rol</Button>
					</Link>
				</div>

				<Card className="overflow-hidden">
					<div className="overflow-x-auto">
						{!roles ? (
							<div className="text-center py-10 text-gray-500">
								No hay permisos creados aún.
							</div>
						) : (
							<>
								<TableRoles roles={roles} />
								<Pagination totalPages={totalPages} />
							</>
						)}
					</div>
				</Card>
			</div>
		</div>
	);
}
