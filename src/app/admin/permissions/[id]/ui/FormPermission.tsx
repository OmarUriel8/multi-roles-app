'use client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
	Button,
	Card,
	CardContent,
	Checkbox,
	Input,
	Select,
	SelectContent,
	SelectItem,
	SelectTrigger,
	SelectValue,
} from '@/components';
import { Permission } from '@/interfaces';
import { createUpdatePermission } from '@/actions/permissions/create-update-permission';
import { toast } from 'sonner';

interface Props {
	permission?: Permission;
	id: string;
}

type FormPermissionValues = {
	name: string;
	route: string;
	method?: string;
	active: boolean;
};

export const FormPermission = ({ permission, id }: Props) => {
	const {
		register,
		handleSubmit,
		setValue,
		watch,
		formState: { errors },
	} = useForm<FormPermissionValues>({
		defaultValues: {
			...permission,
			method: permission?.method ?? 'ANY',
			active: permission?.active ?? false,
		},
	});

	const methodValue = watch('method');
	const activeValue = watch('active');

	const router = useRouter();
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const onSubmit = async (data: FormPermissionValues) => {
		setLoading(true);
		setError('');

		try {
			const permission = {
				...data,
				method: data.method === 'ANY' ? undefined : data.method,
			};

			const { ok, message } = await createUpdatePermission({ ...permission }, id);

			!ok ? toast.error(message ?? '') : toast.success('Permiso Guardado');

			router.push('/admin/permissions');
			router.refresh();
		} catch (err: any) {
			setError(err.message);
		} finally {
			setLoading(false);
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
						<label className="block text-sm font-medium mb-1">Nombre</label>
						<Input
							placeholder="Ej: Ver Dashboard Admin"
							{...register('name', {
								required: 'El nombre es obligatorio',
							})}
						/>
						<div className="h-6">
							{errors.name && (
								<p className="text-xs text-red-500 mt-1">{errors.name.message}</p>
							)}
						</div>
					</div>

					{/* Ruta */}
					<div>
						<label className="block text-sm font-medium mb-1">Ruta (URL Path)</label>
						<Input
							placeholder="/admin/dashboard"
							{...register('route', {
								required: 'La ruta es obligatoria',
							})}
						/>
						<p className="text-xs text-gray-500 mt-1">
							La ruta que se intentará proteger. Coincidencia exacta o prefijo.
						</p>
						<div className="h-6">
							{errors.route && (
								<p className="text-xs text-red-500">{errors.route.message}</p>
							)}
						</div>
					</div>

					{/* Método HTTP */}
					<div>
						<label className="block text-sm font-medium mb-1">Método HTTP</label>
						<Select
							value={methodValue}
							onValueChange={(value) => setValue('method', value)}
						>
							<SelectTrigger className="w-full">
								<SelectValue placeholder="Cualquiera (ANY)" />
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="ANY">ANY</SelectItem>
								<SelectItem value="GET">GET</SelectItem>
								<SelectItem value="POST">POST</SelectItem>
								<SelectItem value="PUT">PUT</SelectItem>
								<SelectItem value="DELETE">DELETE</SelectItem>
								<SelectItem value="PATCH">PATCH</SelectItem>
							</SelectContent>
						</Select>
					</div>

					{/* Activo */}
					<div className="flex items-center gap-2">
						<label className="text-sm flex gap-2 items-center">
							<Checkbox
								checked={activeValue}
								onCheckedChange={(checked) => setValue('active', Boolean(checked))}
							/>
							Activo
						</label>
					</div>

					{/* Acciones */}
					<div className="flex justify-end space-x-3 pt-4">
						<Button type="button" variant="secondary" onClick={() => router.back()}>
							Cancelar
						</Button>
						<Button type="submit" disabled={loading}>
							Guardar Permiso
						</Button>
					</div>
				</form>
			</CardContent>
		</Card>
	);
};
