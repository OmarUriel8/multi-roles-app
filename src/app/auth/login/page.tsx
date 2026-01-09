import { Suspense } from 'react';
import { LoginForm } from './ui/LoginForm';

export const metadata = {
	title: 'Login',
	description: 'Login',
};

export default function LoginPage() {
	return (
		<div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
			<div className="max-w-md w-full space-y-8">
				<div>
					<h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">
						Iniciar Sesión
					</h2>
				</div>

				<Suspense fallback={<p>Cargando...</p>}>
					<LoginForm />
				</Suspense>
			</div>
		</div>
	);
}
