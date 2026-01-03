import { auth } from '@/auth';
import Image from 'next/image';
import { redirect } from 'next/navigation';

export const metadata = {
	title: 'Role APP',
	description: 'Role APP',
};

export default async function Home() {
	const session = await auth();

	if (!session) {
		redirect('/auth/login');
	}

	redirect('/home');
}
