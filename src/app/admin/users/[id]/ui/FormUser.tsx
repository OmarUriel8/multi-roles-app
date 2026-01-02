'use client';
import { useRouter } from 'next/navigation';
import { Controller, useForm } from 'react-hook-form';
import { useState } from 'react';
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
import { Role, User } from '@/interfaces';
import { toast } from 'sonner';
import { createUpdateUser } from '@/actions';

type UserFormValues = {
	name: string;
	email: string;
	password: string;
	roleId: string;
	active: boolean;
};

interface Props {
	user?: User;
	id: string;
	roles: Role[];
}
export const FormUser = ({ user, id, roles }: Props) => {
	const router = useRouter();
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState('');

	const {
		register,
		handleSubmit,
		watch,
		setValue,
		control,
		formState: { errors },
	} = useForm<UserFormValues>({
		defaultValues: {
			name: user?.name ?? '',
			email: user?.email ?? '',
			password: '',
			roleId: user?.roles && user?.roles.length > 0 ? user?.roles[0].roleId : '',
			active: user?.active ?? true,
		},
	});

	const activeValue = watch('active');

	let configPassword = !user
		? {
				required: 'La contraseña es obligatoria',
				minLength: {
					value: 6,
					message: 'Mínimo 6 caracteres',
				},
		  }
		: {};

	const onSubmit = async (data: UserFormValues) => {
		setLoading(true);
		setError('');

		try {
			const { password, roleId, active, ...restData } = data;

			let newPassword: string | undefined = '';
			if (password === '') {
				newPassword = undefined;
			} else {
				newPassword = password;
			}
			if (roleId === '') {
				setError('Role es obligatorio');
				return;
			}

			const { ok, message } = await createUpdateUser(
				{
					...restData,
					password: newPassword,
					roleIds: [roleId],
					active: !!active,
				},
				id
			);

			!ok ? toast.error(message ?? '') : toast.success('Usuario Guardado');

			router.push('/admin/users');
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
						<label className="block text-sm font-medium mb-1">Nombre Completo</label>
						<Input
							placeholder="Ej: Juan Pérez"
							{...register('name', {
								required: 'El nombre es obligatorio',
								minLength: {
									value: 3,
									message: 'Debe tener al menos 3 caracteres',
								},
							})}
						/>
						<div className="h-6">
							{errors.name && (
								<p className="text-xs text-red-500 mt-1">{errors.name.message}</p>
							)}
						</div>
					</div>

					{/* Correo electronico */}
					<div>
						<label className="block text-sm font-medium mb-1">Correo Electrónico</label>

						<Input
							type="email"
							placeholder="juan@ejemplo.com"
							{...register('email', {
								required: 'El correo es obligatorio',
							})}
						/>
						<div className="h-6">
							{errors.email && (
								<p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
							)}
						</div>
					</div>

					{/* Contraseña */}
					<div>
						<label className="block text-sm font-medium mb-1">Contraseña</label>
						<Input
							type="password"
							placeholder="Mínimo 6 caracteres"
							{...register('password', configPassword)}
						/>

						<div className="h-6">
							{user && (
								<span className="text-sm text-blue-500">
									Si no requiere actualizar la contraseña no llene el campo
								</span>
							)}
							{errors.password && (
								<p className="text-xs text-red-500 mt-1">{errors.password.message}</p>
							)}
						</div>
					</div>

					<div>
						<label className="block text-sm font-medium text-gray-700 mb-2">
							Asignar Rol
						</label>
						{roles.length === 0 ? (
							<div className="px-2 py-2 text-sm text-muted-foreground text-center">
								No hay roles disponibles
							</div>
						) : (
							<>
								<Controller
									name="roleId"
									control={control}
									rules={{ required: 'Debes seleccionar un rol' }}
									render={({ field }) => (
										<Select
											value={field.value}
											onValueChange={(value) => field.onChange(value)}
										>
											<SelectTrigger className="w-full">
												<SelectValue placeholder="Selecciona un rol" />
											</SelectTrigger>

											<SelectContent>
												{roles.map((role) => (
													<SelectItem key={role.id} value={String(role.id)}>
														{role.name}
													</SelectItem>
												))}
											</SelectContent>
										</Select>
									)}
								/>
								<div className="h-6">
									{errors.roleId && (
										<p className="mt-2 text-sm text-red-600">{errors.roleId.message}</p>
									)}
								</div>
							</>
						)}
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

					<div className="flex justify-end space-x-3">
						<Button type="button" variant="secondary" onClick={() => router.back()}>
							Cancelar
						</Button>
						<Button type="submit" disabled={loading}>
							Guardar Usuario
						</Button>
					</div>
				</form>
			</CardContent>
		</Card>
	);
};
