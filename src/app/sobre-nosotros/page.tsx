export const metadata = {
	title: 'Sobre nosostros',
	description: 'Sobre nosostros',
};
export default async function SobreNosotrosPage() {
	return (
		<div className="min-h-screen bg-gray-50">
			<div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
				<div className="bg-white shadow rounded-lg p-6">
					<h1 className="text-3xl font-bold text-gray-900 mb-4">Sobre Nosotros</h1>
					<p className="text-gray-600 mb-6">
						Esta es la página sobre nosotros. Solo los usuarios con el permiso
						/sobre-nosotros pueden acceder aquí.
					</p>
					<div className="space-y-4">
						<div>
							<h2 className="text-xl font-semibold mb-2">Nuestra Historia</h2>
							<p className="text-gray-600">
								Somos una empresa dedicada a proporcionar soluciones innovadoras para
								nuestros clientes. Fundada en 2020, hemos crecido constantemente y nos
								enorgullecemos de nuestro compromiso con la excelencia.
							</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}
