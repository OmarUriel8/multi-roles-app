export type Permission = {
	id: string;
	name: string;
	route: string;
	method: string | null;
	active: boolean;
};
