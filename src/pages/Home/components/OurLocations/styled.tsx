import styled from 'styled-components';

import { Container, Flex } from 'components/styled';

import { styledCustomProps } from 'services/styledCustomProps';
import { IsActiveType } from 'types';
import { DrinksMenuTitle } from '../DrinksMenu/styled';

export const OurLocationsWrapper = styled('div')`
	background: #f3f0fa;
	padding: 60px 0 144px;
	border-radius: 25px;

	${Container} {
		position: relative;
		z-index: 100;
	}

	img {
		border-radius: 20px;
		box-shadow: 0px 4px 4px 0px rgba(0, 0, 0, 0.25);
		object-fit: cover;
	}

	@media (max-width: 1300px) {
		padding: 60px 0 170px;
	}

	@media (max-width: 900px) {
		padding: 60px 0 180px;

		${DrinksMenuTitle} {
			text-align: center;
		}
	}

	@media (max-width: 600px) {
		border-radius: 0;
	}
`;

export const OurLocationsDescription = styled('p')`
	font-size: 18px;
	line-height: 22px;
	max-width: 360px;

	@media (max-width: 900px) {
		text-align: center;
		max-width: 100%;
	}

	@media (max-width: 480px) {
		font-size: 16px;
		line-height: 20px;
	}
`;

export const ChooseDistrict = styled('p')`
	padding-left: 25px;
	font-size: 18px;
	font-weight: 600;
`;

export const ChooseDistrictSelectWrapper = styled('div')`
	position: relative;
	width: 100%;
	max-width: 411px;
	z-index: 10;
	user-select: none;

	@media (max-width: 900px) {
		max-width: 100%;
	}
`;

export const ChooseDistrictSelect = styled('div').withConfig(
	styledCustomProps
)<IsActiveType>(
	({ isActive }) => `
	width: 100%;
	max-width: 411px;
	border-radius: ${isActive ? '15px 15px 0 0' : '15px'};
	position: relative;
	background: linear-gradient(
		95deg,
		rgba(143, 80, 209, 0.05) 17.57%,
		rgba(143, 80, 209, 0.2) 82.71%
	);
	font-size: 18px;
	padding: 31px 38px 26px 38px;
	cursor: pointer;
	overflow: hidden;

	${Flex} {
		color: rgba(0, 0, 0, 0.5);
	}

	@media (max-width: 900px) {
		max-width: 100%;
	}
`
);

export const ChooseDistrictSelectList = styled('ul')`
	list-style: none;
	color: #00000080;
	padding: 8px 15px 15px;
	position: absolute;
	top: 88px;
	left: 0;
	width: 100%;
	max-width: 411px;
	background: linear-gradient(
		95deg,
		rgba(143, 80, 209, 0.05) 17.57%,
		rgba(143, 80, 209, 0.2) 82.71%
	);
	z-index: 10;
	border-radius: 0 0 15px 15px;
	max-height: 155px;
	overflow-y: auto;

	&::-webkit-scrollbar {
		display: none;
	}
	scrollbar-width: none;

	@media (max-width: 900px) {
		max-width: 100%;
	}

	li {
		padding: 20px 23px;
		cursor: pointer;
		transition: 300ms ease;
		border-radius: 15px;

		&:hover {
			background: #00000036;
		}
	}
`;

export const ChooseDistrictLine = styled('div').withConfig(
	styledCustomProps
)<IsActiveType>(
	({ isActive }) => `
	height: 1px;
	background: #00000066;
	position: absolute;
	bottom: 0;
	left: 0;
	width: 100%;
	z-index: 11;
	opacity: ${isActive ? '1' : '0'};
`
);
