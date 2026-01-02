import { PermissionRoleElement } from './role';

export interface UserResponse {
	totalCount: number;
	totalPages: number;
	users: User[];
}

export interface User {
	id: string;
	email: string;
	password: string;
	name: string;
	active: boolean;
	roles?: PermissionRoleElement[];
}
