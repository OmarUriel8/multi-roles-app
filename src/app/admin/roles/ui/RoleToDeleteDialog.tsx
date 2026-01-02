'use client';

import { deleteRoleById } from '@/actions';
import {
	Button,
	Dialog,
	DialogContent,
	DialogDescription,
	DialogFooter,
	DialogHeader,
	DialogTitle,
} from '@/components';
import { useRoleToDelete } from '@/stores';
import { toast } from 'sonner';

export const RoleToDeleteDialog = () => {
	const isOpenCancelDialog = useRoleToDelete((store) => store.isOpenCancelDialog);
	const setOpenCloseDialog = useRoleToDelete((store) => store.setOpenCloseDialog);
	const clearState = useRoleToDelete((store) => store.clearState);
	const id = useRoleToDelete((store) => store.id);
	const name = useRoleToDelete((store) => store.name);

	const handleConfirmButton = async () => {
		if (!id) return;

		const { ok, message } = await deleteRoleById(id);

		ok ? toast.success(message) : toast.error(message);

		setOpenCloseDialog(false);
		clearState();
	};

	return (
		<Dialog open={isOpenCancelDialog} onOpenChange={setOpenCloseDialog}>
			<DialogContent>
				<DialogHeader>
					<DialogTitle>¿Está seguro que quiere eliminar el role {name}? </DialogTitle>
					<DialogDescription>
						Una vez eliminado no se podrá recuperar la información
					</DialogDescription>
				</DialogHeader>

				<DialogFooter>
					<Button
						variant="outline"
						onClick={() => {
							setOpenCloseDialog(false);
							clearState();
						}}
					>
						Cancelar
					</Button>

					<Button variant="destructive" onClick={handleConfirmButton}>
						Confirmar
					</Button>
				</DialogFooter>
			</DialogContent>
		</Dialog>
	);
};
