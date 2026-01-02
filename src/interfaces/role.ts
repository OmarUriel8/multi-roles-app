import { Permission } from './permission';
import { User } from './user';

export interface RolesResponse {
	totalCount: number;
	totalPages: number;
	roles: Role[];
}

export interface Role {
	id: string;
	name: string;
	description: string;
	createdAt: Date;
	updatedAt: Date;
	permissions: PermissionRoleElement[];
	users: UserElement[];
}

export interface PermissionRoleElement {
	id: string;
	roleId: string;
	permissionId: string;
	createdAt: Date;
	role: Role;
}

export interface UserElement {
	id: string;
	userId: string;
	roleId: string;
	createdAt: Date;
	user: User;
}
