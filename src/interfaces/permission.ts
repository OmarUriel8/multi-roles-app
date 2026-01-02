import { PermissionRoleElement } from './role';

export interface PermissionsResponse {
	totalCount: number;
	totalPages: number;
	permissions: Permission[];
}

export interface Permission {
	id: string;
	name: string;
	route: string;
	method: string | null;
	active: boolean;
	createdAt: Date;
	updatedAt: Date;
	roles?: PermissionRoleElement[];
}
