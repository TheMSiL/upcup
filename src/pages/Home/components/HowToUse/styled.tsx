import styled from 'styled-components';

import { Flex, Grid } from 'components/styled';
import { DrinksMenuDescription, DrinksMenuWrapper } from '../DrinksMenu/styled';

import { styledCustomProps } from 'services/styledCustomProps';
import { IsActiveType } from 'types';
import { IBannerSlideProps } from '../Banner/styled';

export const HowToUseWrapper = styled(DrinksMenuWrapper).withConfig(
	styledCustomProps
)<IBannerSlideProps>(
	({ background }) => `
  position: relative;
	user-select: none;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: url(${background}) no-repeat left top;
    border-radius: 25px;
    pointer-events: none;
  }

  @media (max-width: 1600px) {
    &::before {
      width: 60%;
       background: url(${background}) no-repeat left bottom;
    }
  }

  @media (max-width: 1400px) {
    overflow: hidden;

    &::before {
     content: none;
    }
  }

  @media (max-width: 1400px) {
    padding: 40px;
  }

	@media (max-width: 650px) {
		padding: 30px;
	}

	@media (max-width: 480px) {
		padding: 20px;
	}

  ${Grid} {
    position: relative;
    z-index: 2;
  }
 `
);

export const HowToUseImg = styled('img')`
	position: absolute;
	top: 80px;
	left: 0;
	pointer-events: none;

	@media (max-width: 1600px) {
		top: -10px;
	}

	@media (max-width: 1400px) {
		left: -70px;
	}

	@media (max-width: 1200px) {
		left: -120px;
	}

	@media (max-width: 1100px) {
		position: static;
		margin: 0 auto;
	}

	@media (max-width: 900px) {
		margin: 0;
	}
`;

export const HowToUseItem = styled(Grid)`
	@property --how-bg-start {
		syntax: '<color>';
		inherits: false;
		initial-value: rgba(143, 80, 209, 0.05);
	}

	@property --how-bg-end {
		syntax: '<color>';
		inherits: false;
		initial-value: rgba(143, 80, 209, 0.2);
	}

	border-radius: 18px;
	background: linear-gradient(
		93deg,
		var(--how-bg-start) 20.33%,
		var(--how-bg-end) 84.02%
	);
	font-size: 11px;
	line-height: 15px;
	width: 200px;
	padding: 21px 9px 15px 17px;

	transition: --how-bg-start 300ms ease, --how-bg-end 300ms ease, all 300ms ease;

	&:hover {
		--how-bg-start: var(--orange-color);
		--how-bg-end: var(--orange-color);
	}

	p {
		height: 60px;
	}

	@media (max-width: 1100px) {
		width: 100%;
		padding: 20px 10px;
	}

	@media (max-width: 600px) {
		font-size: 14px;
		p {
			height: auto;
		}

		&:hover {
			--how-bg-start: rgba(143, 80, 209, 0.05);
			--how-bg-end: rgba(143, 80, 209, 0.2);
		}
	}
`;

export const HowToUseItemImgWrapper = styled(Flex)`
	height: 94px;
`;

export const HowToUseItemsWrapper = styled(Grid)`
	gap: 29px 19px;
	max-width: 785px;
	margin-left: auto;

	@media (max-width: 1100px) {
		max-width: 100%;
	}
`;

export const HowToUseItemNumber = styled(Flex)`
	background: var(--orange-color);
	font-size: 17px;
	font-weight: 700;
	border-radius: 8px;
	background: #fbb03b;
	width: 40px;
	height: 40px;
	cursor: default;
`;

export const HowToUseDescription = styled(DrinksMenuDescription)`
	max-width: 444px;

	@media (max-width: 1400px) {
		max-width: 100%;
	}
`;

export const HowToUseImgWrapper = styled('div')`
	position: absolute;
	width: 563px;
	height: 714px;
	bottom: 0;

	@media (max-width: 1100px) {
		position: relative;
		margin: 0 auto;
		width: 100%;
		max-width: 369px;
		height: auto;
	}

	@media (max-width: 900px) {
		margin: 0;
	}
`;

export const TooltipWrapper = styled('div').withConfig(
	styledCustomProps
)<IsActiveType>(
	({ isActive }) => `
	position: absolute;
	z-index: ${isActive ? '10' : '4'};
	cursor: pointer;

	&.syrups {
		top: 420px;
		left: 190px;

		@media (max-width: 1600px) {
		  top: 340px;
		}

		@media (max-width: 1400px) {
			left: 120px;
		}

		@media (max-width: 1200px) {
			left: 70px;
		}

		@media (max-width: 900px) {
			left: 20px;
		}
	}

	&.cupLids {
		top: 370px;
		left: 190px;

		@media (max-width: 1600px) {
		  top: 280px;
		}

		@media (max-width: 1400px) {
			left: 120px;
		}

		@media (max-width: 1200px) {
			left: 70px;
		}

		@media (max-width: 900px) {
			left: 20px;
		}
	}

	&.takeCup {
		top: 485px;
		left: 190px;

		@media (max-width: 1600px) {
		  top: 395px;
		}

		@media (max-width: 1400px) {
			left: 120px;
		}

		@media (max-width: 1200px) {
			left: 70px;
		}

		@media (max-width: 900px) {
			left: 20px;
		}
	}

	&.putCupMachine {
		top: 370px;
		left: 385px;

		@media (max-width: 1600px) {
		  top: 275px;
		}

		@media (max-width: 1400px) {
			left: 315px;
		}

		@media (max-width: 1200px) {
			left: 265px;
		}

		@media (max-width: 900px) {
			left: 215px;
		}
	}

	&.trashWindow {
		top: 485px;
		left: 380px;

		@media (max-width: 1600px) {
		  top: 395px;
		}

		@media (max-width: 1400px) {
			left: 320px;
		}

		@media (max-width: 1200px) {
			left: 270px;
		}

		@media (max-width: 900px) {
			left: 220px;
		}
	}

	&.payment {
		top: 310px;
		left: 300px;

		@media (max-width: 1600px) {
		  top: 220px;
		}

		@media (max-width: 1400px) {
			left: 230px;
		}

		@media (max-width: 1200px) {
			left: 180px;
		}

		@media (max-width: 900px) {
			left: 130px;
		}
	}
`
);

export const TooltipSvgWrapper = styled(Flex).withConfig(
	styledCustomProps
)<IsActiveType>(
	({ isActive }) => `
		width: 32px;
		height: 32px;
		border-radius: 50%;
		background: ${isActive ? 'var(--orange-color)' : '#FFF'};
		z-index: ${isActive ? '6' : '-1'};
		position: absolute;
	`
);

export const Tooltip = styled('div').withConfig(styledCustomProps)<{
	type: string | false;
}>(
	({ type }) => `
		position: absolute;
		top: ${type ? '15px' : '-25px'};
		left: 15px;
		top: ${type ? '5px' : '-40px'};
		background: #fff;
		width: max-content;
		max-width: 350px;
		padding: ${type ? '15px 30px 15px 45px' : '15px 30px'};
		border-radius: 10px;
		box-shadow: 0 8px 20px rgba(0,0,0,0.5);
		z-index: 5;
		cursor: default;

		li {
			margin-bottom: 5px;
		}

		@media (max-width: 650px) {
			font-size: 14px;
			padding: ${type ? '10px 20px 10px 30px' : '10px 20px'};
			top: ${type ? '10px' : '-25px'};
			max-width: 280px;
		}

		@media (max-width: 560px) {
		font-size: 14px;
			max-width: 190px;
			top: ${type ? '10px' : '-50px'};
			left: 0;
		}
	`
);
