import styled from 'styled-components';

import { DrinksMenuTitle } from '../DrinksMenu/styled';

import { Flex, Grid } from 'components/styled';
import { styledCustomProps } from 'services/styledCustomProps';
import { IBannerSlideProps } from '../Banner/styled';

export const CollaborationWrapper = styled('div').withConfig(
	styledCustomProps
)<IBannerSlideProps>(
	({ background }) =>
		`
	background: url(${background}) no-repeat center center;
	background-size: cover;
	padding: 62px 0 40px;
	min-height: 450px;
	position: relative;
	z-index: 2;

	@media (max-width: 800px) {
	  background: url(${background}) no-repeat center bottom;
	  background-size: cover;
	}

`
);

export const CollaborationTitle = styled(DrinksMenuTitle)`
	color: #fff;
`;

export const CollaborationDescription = styled('div')`
	font-size: 15px;
	font-weight: 500;
	line-height: 18px;
	max-width: 340px;
	color: #fff;

	@media (max-width: 800px) {
		max-width: 100%;
		text-align: center;
	}
`;

export const CollaborationContent = styled(Grid)`
	max-width: 400px;

	@media (max-width: 800px) {
		max-width: 100%;
	}
`;

export const CollaborationLinkArrow = styled(Flex)`
	position: absolute;
	border-radius: 24px;
	background: rgba(255, 255, 255, 0.2);
	width: 72px;
	height: 72px;
	top: 4px;
	right: 4px;
	transition: 300ms ease;
	padding-right: 27px;
`;

export const CollaborationLink = styled(Flex)`
	border-radius: 27px;
	background: rgba(255, 255, 255, 0.1);
	box-shadow: 0px 4px 15px 0px rgba(0, 0, 0, 0.25) inset;
	max-width: 250px;
	padding: 30px 0 28px 47px;
	color: #fff;
	font-weight: 500;
	position: relative;
	transition: 300ms ease;

	@media (max-width: 800px) {
		margin: 0 auto;
		width: 100%;
		max-width: 300px;
		border-radius: 10px;
		background: rgba(255, 255, 255, 0.24);
		padding: 30px 0;
	}

	@media (max-width: 550px) {
		margin: 40px auto 0;
	}

	@media (max-width: 380px) {
		margin: 0px auto 0;
	}

	&:hover {
		${CollaborationLinkArrow} {
			background: var(--orange-color);
		}
	}
`;

export const CollaborationItems = styled('div')`
	position: relative;
	height: 100%;

	@media (max-width: 800px) {
		height: 400px;
	}

	@media (max-width: 480px) {
		height: 300px;
	}
`;

export const CollaborationItem = styled(Flex)`
	position: absolute;

	${Flex} {
		position: relative;
		left: -15px;
		top: 25px;

		@media (max-width: 380px) {
			top: 15px;
		}
	}

	&.collaboration_item-1 {
		top: 0;
		left: 0;

		@media (max-width: 1000px) {
			left: -110px;
		}

		@media (max-width: 800px) {
			left: 0;
			top: 0;
		}
	}

	&.collaboration_item-2 {
		top: 90px;
		left: 70px;

		@media (max-width: 1000px) {
			left: -40px;
		}

		@media (max-width: 800px) {
			left: 80px;
			top: 85px;
		}

		@media (max-width: 600px) {
			left: 65px;
			top: 75px;
		}

		@media (max-width: 380px) {
			left: 50px;
			top: 50px;
		}
	}

	&.collaboration_item-3 {
		top: 175px;
		left: 150px;

		@media (max-width: 1000px) {
			left: 30px;
		}

		@media (max-width: 800px) {
			left: 150px;
			top: 160px;
		}

		@media (max-width: 600px) {
			left: 130px;
			top: 140px;
		}

		@media (max-width: 380px) {
			left: 110px;
			top: 90px;
		}
	}

	&.collaboration_item-4 {
		top: 260px;
		left: 240px;

		@media (max-width: 1000px) {
			left: 110px;
		}

		@media (max-width: 800px) {
			left: 220px;
			top: 240px;
		}

		@media (max-width: 600px) {
			left: 190px;
			top: 200px;
		}

		@media (max-width: 380px) {
			left: 170px;
			top: 140px;
		}
	}

	p {
		color: #fff;
		font-size: 15px;
		font-weight: 500;
		max-width: 165px;
		min-width: 165px;
		text-align: start;

		@media (max-width: 380px) {
			font-size: 12px;
			max-width: 132px;
			min-width: 132px;
		}
	}

	img {
		width: 150px;
		height: 150px;
		flex-shrink: 0;

		@media (max-width: 800px) {
			width: 120px;
			height: 120px;
		}

		@media (max-width: 600px) {
			width: 100px;
			height: 100px;
		}

		@media (max-width: 380px) {
			width: 70px;
			height: 70px;
		}
	}

	svg {
		margin-top: 7px;

		@media (max-width: 480px) {
			margin-top: 4px;
		}
	}
`;
