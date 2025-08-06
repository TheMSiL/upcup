import styled, { CSSProperties } from 'styled-components';

import { styledCustomProps } from 'services/styledCustomProps';

export const Container = styled('div')`
	max-width: 1540px;
	margin: 0 auto;
	width: 100%;
	position: relative;
	z-index: 2;

	@media (max-width: 1600px) {
		max-width: 100%;
		padding: 0 40px;
	}

	@media (max-width: 1200px) {
		padding: 0 30px;
	}

	@media (max-width: 650px) {
		padding: 0 20px;
	}
`;

type GridType = {
	columns?: number;
	gap?: number;
	align?: CSSProperties['alignItems'];
	justifyItems?: CSSProperties['justifyItems'];
	width?: CSSProperties['width'];
};

type FlexType = {
	direction?: CSSProperties['flexDirection'];
	align?: CSSProperties['alignItems'];
	justify?: CSSProperties['justifyContent'];
	wrap?: CSSProperties['flexWrap'];
	gap?: number;
	width?: CSSProperties['width'];
	height?: CSSProperties['height'];
};

export const Grid = styled('div').withConfig(styledCustomProps)<GridType>(
	({
		columns = 1,
		gap = 20,
		align = 'center',
		justifyItems,
		width = 'auto',
	}) => `
  display: grid;
  grid-template-columns: repeat(${columns}, 1fr);
  align-items: ${align};
  ${justifyItems && `justify-items: ${justifyItems}`};
  gap: ${gap}px;
  width: ${width};
`
);

export const Flex = styled('div').withConfig(styledCustomProps)<FlexType>(
	({
		direction = 'row',
		align = 'center',
		justify = 'space-between',
		wrap,
		gap = 30,
		height = 'auto',
		width = 'auto',
	}) => `
  display: flex;
  flex-direction: ${direction};
  align-items: ${align};
  flex-wrap: ${wrap ? wrap : ''};
  justify-content: ${justify};
  gap: ${gap}px;
  width: ${width};
  height: ${height};
`
);
