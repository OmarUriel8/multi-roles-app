import { getPermissionsPagination } from '@/actions';
import { Button, Card, Pagination } from '@/components';
import Link from 'next/link';
import { TablePermissions } from './ui/TablePermissions';

export const metadata = {
	title: 'Gestion de Permisos',
	description: 'Gestion de Permisos',
};
interface Props {
	searchParams: Promise<{
		page: string;
		limit: string;
	}>;
}

export default async function PermissionsPage({ searchParams }: Props) {
	const limit = (await searchParams).limit ? parseInt((await searchParams).limit!) : 0;
	const page = (await searchParams).page ? parseInt((await searchParams).page!) : 0;

	const { permissions, totalPages } = await getPermissionsPagination({
		activeOnly: false,
		page,
		limit,
	});

	return (
		<div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
			<div className="max-w-7xl mx-auto">
				<div className="flex justify-between items-center mb-6">
					<div>
						<h1 className="text-3xl font-bold text-gray-900">Permisos</h1>
						<p className="mt-1 text-sm text-gray-500">
							Gestiona los permisos de acceso a rutas
						</p>
					</div>
					<Link href="/admin/permissions/new">
						<Button>Crear Permiso</Button>
					</Link>
				</div>

				<Card className="overflow-hidden">
					<div className="overflow-x-auto">
						{!permissions ? (
							<div className="text-center py-10 text-gray-500">
								No hay permisos creados aún.
							</div>
						) : (
							<>
								<TablePermissions permissions={permissions} />
								<Pagination totalPages={totalPages} />
							</>
						)}
					</div>
				</Card>
			</div>
		</div>
	);
}
