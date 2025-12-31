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
	roles?: RoleElement[];
}

export interface RoleElement {
	id: string;
	roleId: string;
	permissionId: string;
	createdAt: Date;
	role: RoleRole;
}

export interface RoleRole {
	id: string;
	name: string;
}
