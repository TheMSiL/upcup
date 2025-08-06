import { Flex } from 'components/styled';
import styled from 'styled-components';

export const ErrorImgWrapper = styled('div')`
	display: flex;
	justify-content: center;
	align-items: center;
	padding-left: 50px;

	img {
		max-height: 40vh;
	}
`;

export const Error404 = styled('h1')`
	font-size: 100px;
	text-align: center;

	span {
		color: var(--orange-color);
	}
`;

export const ErrorPageNotFound = styled('p')`
	font-size: 40px;
`;

export const ErrorPageContent = styled(Flex)`
	padding-top: 50px;
	padding-bottom: 100px;
`;
