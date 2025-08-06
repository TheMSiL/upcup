import styled from 'styled-components';

import { Grid } from 'components/styled';
import { styledCustomProps } from 'services/styledCustomProps';
import { IsActiveType } from 'types';

export const PartnershipVariablesItems = styled(Grid)`
	& > div:last-of-type {
		margin-top: 120px;

		@media (max-width: 1000px) {
			margin-top: 0;
		}
	}
`;

export const PartnershipVariablesItem = styled(Grid)`
	padding: 35px 40px 55px;
	border-radius: 25px;
	background: rgba(143, 80, 209, 0.08);
	position: relative;

	@media (max-width: 650px) {
		padding: 35px;
	}

	@media (max-width: 480px) {
		padding: 20px;
	}
`;

export const PartnershipVariablesItemNumber = styled('div')`
	position: absolute;
	color: var(--orange-color);
	font-size: 220px;
	font-weight: 700;
	top: -125px;
	right: 80%;

	@media (max-width: 1540px) {
		right: 76%;
	}

	@media (max-width: 1430px) {
		right: 74%;
	}

	@media (max-width: 1200px) {
		font-size: 180px;
		right: 73%;
	}

	@media (max-width: 1000px) {
		right: 25px;
		top: -100px;
	}

	@media (max-width: 650px) {
		font-size: 120px;
		top: -70px;
	}
`;

export const PartnershipVariablesItemTitle = styled('h4')`
	padding-left: 124px;
	font-size: 36px;
	font-weight: 700;
	line-height: 38px;
	max-width: 500px;
	min-height: 76px;

	@media (max-width: 1540px) {
		font-size: 30px;
		line-height: 34px;
		min-height: 60px;
		max-width: 450px;
	}

	@media (max-width: 1430px) {
		max-width: 100%;
		font-size: 32px;
		min-height: 0;
	}

	@media (max-width: 1200px) {
		font-size: 26px;
		line-height: 32px;
	}

	@media (max-width: 1000px) {
		font-size: 34px;
		line-height: 38px;
		padding-left: 0;
	}

	@media (max-width: 650px) {
		font-size: 24px;
		line-height: 30px;
	}
`;

export const PartnershipVariablesItemImg = styled('img').withConfig(
	styledCustomProps
)<IsActiveType>(
	({ isActive }) => `
	position: absolute;
	top: ${isActive ? '-110px' : '-40px'};
	right: 40px;

	@media (max-width: 1430px) {
	  display: none;
	}

	@media (max-width: 1000px) {
		display: block;
		position: static;
	}

`
);

export const PartnershipVariablesItemDescription = styled(Grid)`
	font-size: 17px;
	font-weight: 500;
	line-height: 22px;
`;

export const PartnershipVariablesItemSubDescription = styled(Grid)`
	h5 {
		font-size: 24px;
		font-weight: 500;
		line-height: 30px;
	}

	ul {
		list-style: none;
		font-size: 17px;
		font-weight: 500;
		line-height: 22px;
	}
`;
