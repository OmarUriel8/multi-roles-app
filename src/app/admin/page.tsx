import Link from 'next/link';

export const metadata = {
	title: 'Gestion del administrador',
	description: 'Gestion del administrador',
};

export default function AdminPage() {
	return (
		<div className="min-h-screen bg-gray-50">
			<div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
				<div className="bg-white shadow rounded-lg p-6">
					<h1 className="text-3xl font-bold text-gray-900 mb-4">
						Panel de Administración
					</h1>
					<p className="text-gray-600 mb-6">
						Gestiona usuarios, roles y permisos del sistema.
					</p>
					<div className="grid grid-cols-1 md:grid-cols-3 gap-4">
						<Link
							href="/admin/users"
							className="block p-6 bg-indigo-50 rounded-lg hover:bg-indigo-100 transition"
						>
							<h2 className="text-xl font-semibold text-indigo-900 mb-2">Usuarios</h2>
							<p className="text-indigo-700">Gestiona los usuarios del sistema</p>
						</Link>
						<Link
							href="/admin/roles"
							className="block p-6 bg-green-50 rounded-lg hover:bg-green-100 transition"
						>
							<h2 className="text-xl font-semibold text-green-900 mb-2">Roles</h2>
							<p className="text-green-700">Gestiona los roles del sistema</p>
						</Link>
						<Link
							href="/admin/permissions"
							className="block p-6 bg-purple-50 rounded-lg hover:bg-purple-100 transition"
						>
							<h2 className="text-xl font-semibold text-purple-900 mb-2">Permisos</h2>
							<p className="text-purple-700">Gestiona los permisos del sistema</p>
						</Link>
					</div>
				</div>
			</div>
		</div>
	);
}
