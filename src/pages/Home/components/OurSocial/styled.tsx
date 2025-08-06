import styled from 'styled-components';

import { Flex, Grid } from 'components/styled';
import { styledCustomProps } from 'services/styledCustomProps';
import { IsActiveType } from 'types';

export const OurSocialWrapper = styled('div')`
	padding: 70px 0 134px;
	position: relative;
	background: #2b22380d;

	@media (max-width: 700px) {
		padding: 0 0 120px;
	}
`;

export const OurSocialInfo = styled(Grid)`
	background: linear-gradient(144.49deg, #30233f 6.21%, #553887 85.53%);
	padding: 60px 40px 40px;
	border-radius: 20px;
	color: #fff;
	font-size: 18px;
	line-height: 22px;

	span {
		font-size: 24px;
	}

	h3 {
		font-size: 44px;
		font-weight: 700;
		line-height: 55px;
		max-width: 320px;

		@media (max-width: 1500px) {
			font-size: 36px;
			line-height: 50px;
		}

		@media (max-width: 1430px) {
			font-size: 50px;
			line-height: 55px;
			max-width: 100%;
		}

		@media (max-width: 700px) {
			font-size: 40px;
			line-height: 44px;
		}

		@media (max-width: 480px) {
			font-size: 32px;
			line-height: 36px;
		}
	}

	p {
		max-width: 350px;

		@media (max-width: 1430px) {
			max-width: 100%;
			font-size: 24px;
		}

		@media (max-width: 700px) {
			font-size: 18px;
		}

		@media (max-width: 480px) {
			font-size: 16px;
		}
	}

	img {
		display: block;
		margin-left: auto;

		@media (max-width: 700px) {
			position: absolute;
			right: 20px;
			top: 100px;
		}
	}

	@media (max-width: 700px) {
		background: transparent;
		color: #000;
		padding: 80px 100px 0 0;
	}
`;

export const OurSocialImageWrapper = styled(Flex)`
	height: 730px;
	position: relative;
	overflow: hidden;
`;

export const OurSocialImage = styled('img').withConfig(
	styledCustomProps
)<IsActiveType>(
	({ isActive }) => `
	  position: absolute;
		top: 0;
		width: 410px;
		opacity: ${isActive ? 1 : 0};
		transition: opacity 1s ease-in-out;
		pointer-events: ${isActive ? 'auto' : 'none'};
	 `
);
