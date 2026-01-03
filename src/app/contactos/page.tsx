export const metadata = {
	title: 'Contactos',
	description: 'Contactos',
};
export default async function ContactosPage() {
	return (
		<div className="min-h-screen bg-gray-50">
			<div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
				<div className="bg-white shadow rounded-lg p-6">
					<h1 className="text-3xl font-bold text-gray-900 mb-4">Contactos</h1>
					<p className="text-gray-600 mb-6">
						Esta es la página de contactos. Solo los usuarios con el permiso /contactos
						pueden acceder aquí.
					</p>
					<div className="space-y-4">
						<div>
							<h2 className="text-xl font-semibold mb-2">Información de Contacto</h2>
							<p className="text-gray-600">Email: contacto@ejemplo.com</p>
							<p className="text-gray-600">Teléfono: +1 234 567 890</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
