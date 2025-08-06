import { NavLink } from 'react-router-dom';
import styled from 'styled-components';

import { Flex } from 'components/styled';

export const FooterWrapper = styled('div')`
	background: #2b2238;
	padding: 90px 0;
	width: 100%;
	position: relative;
	z-index: 2;

	@media (max-width: 1000px) {
		padding: 60px 0 0;
	}
`;

export const FooterLogoWrapper = styled('div')`
	height: 190px;

	@media (max-width: 1000px) {
		height: 102px;
	}

	@media (max-width: 650px) {
		margin: 0 auto;
	}
`;

export const FooterBottom = styled(Flex)`
	color: #ffffff40;
	border-top: 1px solid #ffffff40;
	padding-top: 12px;

	@media (max-width: 1000px) {
		padding-bottom: 40px;
	}
`;

export const FooterLink = styled(NavLink)`
	color: #ffffff40;
	transition: 300ms ease;

	&:hover {
		color: #ffffff;
	}
`;

export const FooterListTitle = styled('h3')`
	color: #fff;
	font-size: 24px;
	font-weight: 700;

	@media (max-width: 1300px) {
		font-size: 20px;
	}
`;

export const FooterNavItems = styled(Flex)`
	list-style: none;

	li {
		color: #fff;
		transition: 300ms ease;

		&:hover {
			color: var(--orange-color);
		}
	}
`;

export const FooterSupportName = styled('p')`
	font-size: 24px;
	font-style: normal;
	line-height: 13.758px;
	color: #fff;
`;

export const FooterSupportDescription = styled('div')`
	color: #fff;
	font-size: 16px;
	line-height: 13.758px;

	a {
		color: #fff;
		transition: 300ms ease;

		&:hover {
			color: var(--orange-color);
		}
	}
`;

export const IconWrapper = styled(Flex)`
	color: white;
	transition: color 0.3s ease;
	height: 41px;

	&:hover {
		color: var(--orange-color);
	}
`;
