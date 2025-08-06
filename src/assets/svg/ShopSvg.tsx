import React from 'react';

const ShopSvg: React.FC = () => {
	return (
		<svg
			xmlns='http://www.w3.org/2000/svg'
			width={25}
			height={26}
			fill='none'
		>
			<path
				stroke='#000'
				strokeLinejoin='round'
				strokeWidth={1.5}
				d='M.75 8.326h23.5l-1.226 13.485a2.938 2.938 0 0 1-2.925 2.671H4.901a2.938 2.938 0 0 1-2.925-2.671L.75 8.326Z'
			/>
			<path
				stroke='#000'
				strokeLinecap='round'
				strokeWidth={1.5}
				d='M6.625 11.264V6.857a5.875 5.875 0 1 1 11.75 0v4.407'
			/>
		</svg>
	);
};

export default ShopSvg;
