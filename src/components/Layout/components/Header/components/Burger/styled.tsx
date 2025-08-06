import { NavLink } from 'react-router-dom';
import styled from 'styled-components';

import { IconWrapper } from 'components/Layout/components/Footer/styled';
import { Grid } from 'components/styled';

import { styledCustomProps } from 'services/styledCustomProps';
import { IsActiveType } from 'types';

export const BurgerWrapper = styled('div').withConfig(
	styledCustomProps
)<IsActiveType>(
	({ isActive }) => `
	position: absolute;
	top: 0;
	transition: 300ms ease;
	right: ${isActive ? '0' : '-100%'};
	width: 100%;
	min-height: 100dvh;
	background: #fff;
	padding: 30px 0 0;
	z-index: 1000;
	overflow-y: scroll;	
	max-width: 600px;

	@media (max-width: 800px) {
	  max-width: 100%;
  }
`
);

export const BurgerLink = styled(NavLink).withConfig(
	styledCustomProps
)<IsActiveType>(
	({ isActive }) => `
	padding: 9px 25px;
	position: relative;
	border-radius: 40px;
	border: 1px solid ${isActive ? 'var(--orange-color)' : '#ececec'};
	background: ${isActive ? 'var(--orange-color)' : '#FFF'};

`
);

export const BurgerLinkArrowWrapper = styled('div')`
	position: absolute;
	top: 9px;
	right: 25px;
	pointer-events: none;
`;

export const BurgerLinks = styled(Grid)`
	padding-bottom: 20px;
	border-bottom: 0.5px solid #a8a8a8;
`;

export const BurgerSectionTitle = styled('h3')`
	color: rgba(0, 0, 0, 0.9);
	font-size: 24px;
	font-weight: 600;
	line-height: 18px;
`;

export const BurgerBtn = styled(NavLink)`
	background: #fff;
	padding: 9px 25px;
	transition: 300ms ease;
	border: 1px solid #ececec;
	border-radius: 40px;
	text-align: center;

	&:hover {
		border: 1px solid var(--orange-color);
		background: var(--orange-color);
	}
`;

export const BurgerBtnOrange = styled(BurgerBtn)`
	background: var(--orange-color);
	padding: 9px 25px;
	transition: 300ms ease;
	border: 1px solid var(--orange-color);
	border-radius: 40px;
	text-align: center;

	&:hover {
		border: 1px solid #ececec;
		background: transparent;
	}
`;

export const BurgerContactsText = styled('p')`
	font-size: 18px;
	line-height: 16.628px;

	@media (max-width: 480px) {
		font-size: 16px;
	}
`;

export const BurgerSocialIconWrapper = styled(IconWrapper)`
	color: #000;
`;

export const BurgerContent = styled(Grid)`
	height: calc(100dvh - 60px);
	overflow-y: auto;
`;
