import styled from 'styled-components';

import beforeBg from 'assets/img/home/banner/coffee_beans.png';
import { Flex, Grid } from 'components/styled';
import { styledCustomProps } from 'services/styledCustomProps';
import { IsActiveType } from 'types';

export interface IBannerSlideProps {
	background?: string;
}

export const BannerWrapper = styled(Flex)`
	width: 100%;
	height: 100%;
	padding-top: 40px;
	position: relative;
`;

export const BannerSlide = styled('div')`
	border-radius: 25px;
	width: 100%;
	background: linear-gradient(282deg, #8f50d1 -4.46%, #000 96.65%);
	height: 470px;
	position: relative;
	padding: 80px 60px 26px;

	&::before {
		content: '';
		position: absolute;
		top: 0;
		left: 0;
		width: 100%;
		height: 100%;
		background: url(${beforeBg}) no-repeat right center;
		pointer-events: none;

		@media (max-width: 800px) {
			background: url(${beforeBg}) no-repeat center bottom;
		}
	}

	@media (max-width: 1200px) {
		padding: 60px 30px 26px;
	}

	@media (max-width: 1000px) {
		padding: 58px 40px 20px;
		min-height: 650px;
		overflow: hidden;
	}

	@media (max-width: 600px) {
		padding: 58px 30px 20px;
		min-height: 600px;
		overflow: hidden;
	}

	@media (max-width: 480px) {
		padding: 40px 20px 20px;
		height: 600px;
		min-height: 0;
		overflow: hidden;
	}

	@media (max-width: 400px) {
		height: 500px;
	}
`;

export const BannerImg = styled('img')`
	position: absolute;
	top: -38px;
	right: -64px;
	z-index: 3;
	pointer-events: none;

	@media (max-width: 1200px) {
		scale: 0.9;
		top: -13px;
		right: -75px;
	}

	@media (max-width: 1000px) {
		scale: 1;
		bottom: 0;
		left: -260px;
		top: auto;
		right: auto;
	}

	@media (max-width: 800px) {
		bottom: 0;
		left: auto;
		right: 0%;
	}
`;

export const BannerSlideTitle = styled('h2')`
	color: #fff;
	font-size: 50px;
	line-height: 55px;
	font-weight: 400;
	max-width: 565px;

	@media (max-width: 1200px) {
		font-size: 40px;
		line-height: 45px;
		max-width: 450px;
	}

	@media (max-width: 1000px) {
		max-width: 100%;
	}

	@media (max-width: 800px) {
		font-size: 34px;
		line-height: 42px;
	}

	@media (max-width: 480px) {
		font-size: 30px;
		line-height: 36px;
	}

	@media (max-width: 400px) {
		font-size: 25px;
		line-height: 32px;
	}

	span {
		color: var(--orange-color);
		display: block;
	}
`;

export const BannerSlideItemsTop = styled(Flex)`
	color: #fff;
	font-size: 12px;

	p {
		max-width: 99px;
	}
`;

export const BannerSlideItemsBottom = styled(BannerSlideItemsTop)`
	padding-left: 101px;

	@media (max-width: 1400px) {
		padding-left: 60px;
	}

	@media (max-width: 1200px) {
		padding-left: 30px;
	}
`;

export const BannerSteps = styled(Flex)`
	position: absolute;
	bottom: 26px;
	left: 50%;
	transform: translateX(-50%);
	z-index: 10;
`;

export const BannerStep = styled('div').withConfig(
	styledCustomProps
)<IsActiveType>(
	({ isActive }) => `
  width: ${isActive ? '57px' : '29px'};
  height: 6px;
  border-radius: 20px;
  background-color:
    ${isActive ? '#FFA726' : 'rgba(255, 255, 255, 0.2)'};
  transition: all 0.3s ease;
  cursor: pointer;

  @media (max-width: 1000px) {
background-color:
    ${isActive ? '#FFA726' : '#FFF'};
  }
`
);

export const BannerSlideContent = styled(Grid)`
	position: relative;
	z-index: 2;
`;

export const BannerItemWrapper = styled(Flex)`
	svg {
		flex-shrink: 0;
	}

	@media (max-width: 600px) {
		font-size: 15px;
	}

	@media (max-width: 480px) {
		font-size: 14px;
	}

	@media (max-width: 400px) {
		font-size: 15px;
	}
`;
