import { Grid } from 'components/styled';
import styled from 'styled-components';

export const AboutWrapper = styled('div')`
	padding: 150px 0 120px;
	position: relative;
	z-index: 2;

	img {
		order: 2;
	}

	@media (max-width: 1000px) {
		padding: 100px 0 80px;
	}

	@media (max-width: 800px) {
		padding: 60px 0 50px;

		img {
			order: 1;
		}
	}
`;

export const AboutDescription = styled(Grid)`
	max-width: 522px;
	line-height: 22px;
	font-size: 18px;

	@media (max-width: 800px) {
		text-align: center;
		max-width: 100%;
	}
`;

export const AboutButton = styled('button')`
	border-radius: 15px;
	background: var(--orange-color);
	width: 222px;
	height: 50px;
	padding: 16px 0 15px;
	text-align: center;
	font-size: 14px;
	cursor: pointer;
	transition: 300ms ease;

	&:hover {
		background: #fcbd58;
	}

	@media (max-width: 800px) {
		margin: 0 auto;
		font-size: 16px;

		svg {
			margin-left: 10px;
		}
	}
`;
