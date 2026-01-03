import Link from 'next/link';

export const metadata = {
	title: 'No autorizado',
	description: 'No autorizado, no tiene acceso',
};

export default function UnauthorizedPage() {
	return (
		<div className="min-h-screen bg-gray-50 flex items-center justify-center">
			<div className="max-w-md w-full bg-white shadow rounded-lg p-6 text-center">
				<h1 className="text-3xl font-bold text-gray-900 mb-4">Acceso Denegado</h1>
				<p className="text-gray-600 mb-6">
					No tienes permiso para acceder a esta página.
				</p>
				<Link
					href="/home"
					className="inline-block text-indigo-600 hover:text-indigo-800 underline"
				>
					Volver al inicio
				</Link>
			</div>
		</div>
	);
}
