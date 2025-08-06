import styled from 'styled-components';

import { Flex, Grid } from 'components/styled';

import beforeBg from 'assets/img/home/banner/coffee_beans.png';
import { styledCustomProps } from 'services/styledCustomProps';
import { IsActiveType } from 'types';

export const PartnershipWrapper = styled('div')`
	padding: 45px 0 220px;
	position: relative;

	@media (max-width: 650px) {
		padding: 25px 0 120px;
	}
`;

export const PartnershipAfterTopImg = styled('img')`
	position: absolute;
	top: -100px;
	right: 0;

	@media (max-width: 800px) {
		top: -130px;
	}
`;

export const PartnershipAfterBottomImg = styled('img')`
	position: absolute;
	bottom: -100px;
	left: 0;
`;

export const PartnershipBanner = styled('div')`
	border-radius: 25px;
	background: linear-gradient(282deg, #8f50d1 -4.46%, #000 96.65%);
	padding: 102px 65px;
	position: relative;
	z-index: 2;

	h2 {
		position: relative;
		z-index: 2;
		color: #fff;
		font-size: 48px;
		font-weight: 700;
		position: relative;
		overflow: hidden;
	}

	&::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background: url(${beforeBg}) no-repeat right top;
		pointer-events: none;
		z-index: 1;
	}

	@media (max-width: 850px) {
		h2 {
			font-size: 40px;
		}
	}

	@media (max-width: 650px) {
		padding: 60px 20px 60px 40px;

		&::before {
			background-size: contain;
		}

		h2 {
			font-size: 34px;
		}
	}

	@media (max-width: 480px) {
		padding: 40px 20px;

		h2 {
			font-size: 28px;
		}
	}
`;

export const PartnershipAbout = styled(Grid)`
	max-width: 746px;
	margin: 0 auto;
`;

export const PartnershipAboutTitle = styled('h1')`
	text-align: center;
	font-size: 50px;
	font-weight: 700;
	line-height: 56px;

	@media (max-width: 850px) {
		font-size: 40px;
		line-height: 44px;
	}

	@media (max-width: 650px) {
		font-size: 34px;
		line-height: 40px;
	}

	@media (max-width: 480px) {
		font-size: 30px;
		line-height: 34px;
	}
`;

export const PartnershipAboutDescription = styled(Grid)`
	text-align: center;
	font-size: 18px;
	font-weight: 500;
	line-height: 24px;

	@media (max-width: 480px) {
		font-size: 16px;
		line-height: 22px;
	}
`;

export const PartnershipPromoImgWrapper = styled('div')`
	position: relative;
	width: 100%;

	img {
		margin: 0 auto;
		max-width: 1320px;
		width: 100%;
	}
`;

export const PartnershipPromoTitle = styled('p')`
	max-width: 480px;
	margin: 0 auto;
	text-align: center;
	font-size: 25px;
	font-weight: 500;
	line-height: 30px;

	@media (max-width: 650px) {
		font-size: 24px;
	}
`;

export const PartnershipImgMob = styled('img')`
	margin: 0 auto;
`;

export const PartnerShipDrinkItem = styled('div')`
	color: #000;
	font-size: 24px;
	font-weight: 500;
	line-height: 22px;

	span {
		display: block;
		font-size: 15px;
		line-height: 20px;
	}
`;

export const PartnerShipDrinkItemWrapper = styled(Flex).withConfig(
	styledCustomProps
)<IsActiveType>(
	({ isActive }) => `
		grid-column: ${isActive ? 'span 2' : 'span 1'};

		@media (max-width: 480px) {
			grid-column: span 1;
		}

		svg {
			flex-shrink: 0;
		}
	`
);
