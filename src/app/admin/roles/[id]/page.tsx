import { getPermissionsPagination, getRoleById } from '@/actions';
import { redirect } from 'next/navigation';
import { FormRole } from './ui/FormRole';

interface Props {
	params: Promise<{ id: string }>;
}

export const metadata = {
	title: 'Formulario de rol',
	description: 'Formulario de rol',
};

export default async function NewRolePage({ params }: Props) {
	const id = (await params).id;

	const { data } = await getRoleById(id);

	if (!data && id != 'new') {
		return redirect('/admin/roles');
	}
	const title = id === 'new' ? 'Crear Nuevo Role' : `Editar Role`;

	const { permissions } = await getPermissionsPagination({
		activeOnly: true,
		limit: 1000,
		page: 1,
	});

	return (
		<div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
			<div className="max-w-3xl mx-auto">
				<h1 className="text-3xl font-bold text-gray-900 mb-6">{title}</h1>

				<FormRole role={data} id={id} permissions={permissions} />
			</div>
		</div>
	);
}
