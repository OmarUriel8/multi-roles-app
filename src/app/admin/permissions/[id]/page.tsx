import { getPermissionById } from '@/actions';
import { redirect } from 'next/navigation';
import { FormPermission } from './ui/FormPermission';

export const metadata = {
	title: 'Formulario de Permisos',
	description: 'Formulario de Permisos',
};

interface Props {
	params: Promise<{ id: string }>;
}

export default async function NewPermissionPage({ params }: Props) {
	const id = (await params).id;

	const { data } = await getPermissionById(id);
	if (!data && id != 'new') {
		return redirect('/admin/permissions');
	}
	const title = id === 'new' ? 'Crear Nuevo Permiso' : `Editar Permiso`;

	return (
		<div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
			<div className="max-w-3xl mx-auto">
				<h1 className="text-3xl font-bold text-gray-900 mb-6">{title}</h1>

				<FormPermission permission={data} id={id} />
			</div>
		</div>
	);
}
