import { create } from 'zustand';
interface State {
	isOpenCancelDialog: boolean;
	id: string | undefined;
	name: string | undefined;
	setOpenCloseDialog: (value: boolean) => void;
	setRoleToDelete: (id: string, name: string) => void;
	clearState: () => void;
}

export const useRoleToDelete = create<State>()((set) => ({
	isOpenCancelDialog: false,
	id: undefined,
	name: undefined,
	setOpenCloseDialog: (value: boolean) => {
		set({ isOpenCancelDialog: value });
	},
	setRoleToDelete: (id: string, name: string) => {
		set({
			id: id,
			name: name,
		});
	},
	clearState: () => {
		set({
			id: undefined,
			name: undefined,
		});
	},
}));
