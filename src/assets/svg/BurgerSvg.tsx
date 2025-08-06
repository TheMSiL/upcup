import React from 'react';

const BurgerSvg: React.FC = () => {
	return (
		<svg xmlns='http://www.w3.org/2000/svg' width={35} height={24} fill='none'>
			<path
				stroke='#000'
				strokeLinecap='round'
				strokeWidth={2.623}
				d='M2 2h31M2 11.501h31M2 21h31'
			/>
		</svg>
	);
};

export default BurgerSvg;
