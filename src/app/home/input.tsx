'use client';

import { Button, Input } from '@/components';
import { useRef, useState } from 'react';
export const Inputcustom = () => {
	const [input, setInput] = useState('');
	const [caracteres, setCaracteres] = useState(0);

	const buscarCaracter = () => {
		const total = input.split('|').length - 1;
		console.log(input.split('|'));
		setCaracteres(total);
	};

	return (
		<div className="bg-gray-500 p-10">
			<Input
				type="text"
				className="bg-white"
				value={input}
				onChange={(e) => setInput(e.target.value)}
			/>
			<Button onClick={() => buscarCaracter()}>buscar</Button>
			<div>
				total de | <span>{caracteres}</span>
			</div>
		</div>
	);
};
