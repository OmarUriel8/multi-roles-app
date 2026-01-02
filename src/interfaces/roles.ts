import { Permission } from './permission';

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
	permissions: PermissionElement[];
	users: UserElement[];
}

export interface PermissionElement {
	id: string;
	roleId: string;
	permissionId: string;
	createdAt: Date;
	permission: Permission;
}

// export interface Permission {
//   id:        string;
//   name:      string;
//   route:     string;
//   method:    null;
//   active:    boolean;
//   createdAt: Date;
//   updatedAt: Date;
// }

export interface UserElement {
	id: string;
	userId: string;
	roleId: string;
	createdAt: Date;
	user: User;
}

export interface User {
	id: string;
	email: string;
	name: string;
}
