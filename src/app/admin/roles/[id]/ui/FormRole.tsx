'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button, Card, CardContent, Input } from '@/components';
import { Permission, Role } from '@/interfaces';
import { toast } from 'sonner';
import { createUpdateRole } from '@/actions';

interface Props {
	role?: Role;
	id: string;
	permissions: Permission[];
}

type RoleFormValues = {
	name: string;
	description: string;
	permissionIds: string[];
};

export const FormRole = ({ role, id, permissions }: Props) => {
	const {
		register,
		handleSubmit,
		watch,
		setValue,
		formState: { errors },
	} = useForm<RoleFormValues>({
		defaultValues: {
			name: role?.name ?? '',
			description: role?.description ?? '',
			permissionIds: role?.permissions.map((per) => per.permissionId) ?? [],
		},
	});

	const router = useRouter();
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');
	const selectedPermissions = watch('permissionIds');

	const onSubmit = async (data: RoleFormValues) => {
		setLoading(true);
		setError('');
		// data => { name, description, permissionIds }
		console.log(data);
		try {
			const { ok, message } = await createUpdateRole({ ...data }, id);

			!ok ? toast.error(message ?? '') : toast.success('Role Guardado');

			router.push('/admin/roles');
			router.refresh();
		} catch (err: any) {
			setError(err.message);
		} finally {
			setLoading(false);
		}
	};

	const togglePermission = (id: string) => {
		const current = selectedPermissions || [];

		if (current.includes(id)) {
			setValue(
				'permissionIds',
				current.filter((permId) => permId !== id)
			);
		} else {
			setValue('permissionIds', [...current, id]);
		}
	};
	return (
		<Card>
			<CardContent>
				<form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
					{error && (
						<div className="bg-red-50 border-l-4 border-red-400 p-4">
							<p className="text-sm text-red-700">{error}</p>
						</div>
					)}

					{/* Nombre */}
					<div>
						<label className="block text-sm font-medium mb-1">Nombre del role</label>
						<Input
							placeholder="Ej: Editor"
							{...register('name', {
								required: 'El nombre del rol es obligatorio',
								minLength: {
									value: 2,
									message: 'Debe tener al menos 2 caracteres',
								},
							})}
						/>

						<div className="h-6">
							{errors.name && (
								<p className="text-xs text-red-500 mt-1">{errors.name.message}</p>
							)}
						</div>
					</div>

					<div>
						<label className="block text-sm font-medium mb-1">Descripcióne</label>
						<Input
							placeholder="Descripción breve del rol"
							{...register('description', {
								required: 'La descripción es obligatoria',
								minLength: {
									value: 2,
									message: 'Debe tener al menos 2 caracteres',
								},
							})}
						/>
						<div className="h-6">
							{errors.description && (
								<p className="text-xs text-red-500 mt-1">{errors.description.message}</p>
							)}
						</div>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Asignar Permisos
						</label>

						<div className="border rounded-md p-4 max-h-64 overflow-y-auto bg-gray-50 grid grid-cols-1 md:grid-cols-2 gap-2">
							{permissions.map((perm) => (
								<label
									key={perm.id}
									className="flex items-start space-x-3 p-2 hover:bg-white rounded cursor-pointer transition"
								>
									<input
										type="checkbox"
										checked={selectedPermissions?.includes(perm.id)}
										onChange={() => togglePermission(perm.id)}
										className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded mt-1"
									/>
									<div className="text-sm">
										<p className="font-medium text-gray-700">{perm.name}</p>
										<p className="text-gray-500 text-xs">
											{perm.method || 'ANY'} {perm.route}
										</p>
									</div>
								</label>
							))}

							{permissions.length === 0 && (
								<p className="text-sm text-gray-500 col-span-2 text-center py-4">
									No hay permisos disponibles. Crea permisos primero.
								</p>
							)}
						</div>
						<input
							type="hidden"
							{...register('permissionIds', {
								validate: (value) =>
									value.length > 0 || 'Debes asignar al menos un permiso',
							})}
						/>
						<div className="h-6">
							{errors.permissionIds && (
								<p className="mt-2 text-sm text-red-600">
									{errors.permissionIds.message}
								</p>
							)}
						</div>
					</div>

					<div className="flex justify-end space-x-3">
						<Button type="button" variant="secondary" onClick={() => router.back()}>
							Cancelar
						</Button>
						<Button type="submit" disabled={loading}>
							Guardar Rol
						</Button>
					</div>
				</form>
			</CardContent>
		</Card>
	);
};
