import { auth } from '@/auth';

export const metadata = {
	title: 'Home',
	description: 'Home',
};

export default async function HomePage() {
	const session = await auth();

	return (
		<div className="min-h-screen bg-gray-50">
			<div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
				<div className="bg-white shadow rounded-lg p-6">
					<h1 className="text-3xl font-bold text-gray-900 mb-4">Bienvenido a Home</h1>
					<p className="text-gray-600 mb-6">
						Esta es la página de inicio. Solo los usuarios con el permiso /home pueden
						acceder aquí.
					</p>
					<p className="text-sm text-gray-500">
						Has iniciado sesión como: <strong>{session!.user?.email}</strong>
					</p>
				</div>
			</div>
		</div>
	);
}
