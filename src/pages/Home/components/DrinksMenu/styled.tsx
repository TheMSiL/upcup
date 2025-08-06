import styled from 'styled-components';

import { Flex, Grid } from 'components/styled';

import { styledCustomProps } from 'services/styledCustomProps';
import { IsActiveType } from 'types';

export const DrinksMenuWrapper = styled('div')`
	border-radius: 25px;
	background: #fff;
	padding: 60px;
	box-shadow: 0px 4px 20px rgba(0, 0, 0, 0.1);

	@media (max-width: 1000px) {
		padding: 40px;
	}
	@media (max-width: 650px) {
		padding: 30px;
	}
	@media (max-width: 480px) {
		padding: 20px;
	}
`;

export const DrinksMenuTitle = styled('h2')`
	font-size: 50px;
	font-weight: 700;
	line-height: 90px;

	@media (max-width: 1000px) {
		font-size: 40px;
		line-height: 60px;
	}

	@media (max-width: 800px) {
		font-size: 34px;
		line-height: 40px;
		text-align: center;
	}

	@media (max-width: 480px) {
		font-size: 28px;
		line-height: 30px;
	}
`;

export const DrinksMenuDescription = styled('div')`
	max-width: 360px;
	font-size: 18px;
	line-height: 22px;
	padding: 17px 35px 16px;
	border-radius: 18px;
	border: 0.72px solid #000;
	text-align: center;

	@media (max-width: 1000px) {
		max-width: 100%;
	}

	@media (max-width: 480px) {
		font-size: 16px;
		line-height: 20px;
		padding: 10px 20px;
	}
`;

export const DrinkItem = styled('div')`
	border-radius: 18px;
	background: rgba(143, 80, 209, 0.06);
	padding: 60px 17px 24px;
	position: relative;

	@media (max-width: 480px) {
		cursor: pointer;
	}
`;

export const DrinkItemPrice = styled('div')`
	position: absolute;
	top: 10px;
	right: 11px;
	padding: 7px 15px;
	min-width: 80px;
	font-size: 18px;
	font-weight: 500;
	text-align: center;
	border-radius: 8px;
	background: #fbb03b;

	@media (max-width: 800px) {
		font-size: 16px;
		padding: 5px 10px;
		min-width: 0px;
		top: 5px;
		right: 5px
	}

	@media (max-width: 480px) {
		font-size: 14px;
	}
`;

export const DrinkItemImg = styled(Flex)`
	width: 100%;
	height: 145px;
`;

export const DrinkItemInfo = styled(Grid)`
	padding-bottom: 5px;
	border-bottom: 1px solid #00000050;
	min-height: 60px;

	@media (max-width: 480px) {
		border-bottom: none;
		padding-bottom: 0;
		min-height: 36px;
		text-align: center;
	}
`;

export const DrinkItemInfoSizes = styled('div')`
	font-size: 14px;
	flex-shrink: 0;
`;

export const DrinkItemInfoTitle = styled('div')`
	font-size: 18px;
	font-weight: 700;
	line-height: 18px;
`;

export const DrinkItemDescription = styled('p').withConfig(
	styledCustomProps
)<IsActiveType>(
	({ isActive }) => `
  font-size: 12px;
  line-height: 18px;
  display: ${isActive ? 'block' : '-webkit-box'} ;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
`
);

export const DrinkItemDescriptionTitle = styled('h5')`
	font-size: 14px;
	font-style: normal;
	font-weight: 600;
	line-height: normal;
`;

export const DrinkItemReadMore = styled('button')`
	color: rgba(0, 0, 0, 0.5);
	font-size: 12px;
	line-height: 18px;
	text-decoration-line: underline;
	text-decoration-style: solid;
	text-decoration-skip-ink: none;
	text-decoration-thickness: auto;
	text-underline-offset: auto;
	text-underline-position: from-font;
	cursor: pointer;
	transition: 300ms ease;

	&:hover {
		color: #000;
	}
`;
