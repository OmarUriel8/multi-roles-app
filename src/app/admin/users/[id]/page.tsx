import { getRolesPagination, getUserById } from '@/actions';
import { redirect } from 'next/navigation';
import { FormUser } from './ui/FormUser';

export const metadata = {
	title: 'Formulario de Usuario',
	description: 'Formulario de Usuario',
};

interface Props {
	params: Promise<{ id: string }>;
}

export default async function NewUserPage({ params }: Props) {
	const id = (await params).id;

	const { data } = await getUserById(id);
	if (!data && id != 'new') {
		return redirect('/admin/users');
	}
	const title = id === 'new' ? 'Crear Nuevo Usuario' : `Editar Usuario`;

	const { roles } = await getRolesPagination({
		limit: 1000,
		page: 1,
	});
	return (
		<div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
			<div className="max-w-3xl mx-auto">
				<h1 className="text-3xl font-bold text-gray-900 mb-6">{title}</h1>

				<FormUser user={data} id={id} roles={roles} />
			</div>
		</div>
	);
}
