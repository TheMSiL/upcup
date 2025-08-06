import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Container, Flex, Grid } from 'components/styled';
import { DrinksMenuTitle } from '../DrinksMenu/styled';
import {
	HowToUseDescription,
	HowToUseImg,
	HowToUseImgWrapper,
	HowToUseItem,
	HowToUseItemImgWrapper,
	HowToUseItemNumber,
	HowToUseItemsWrapper,
	HowToUseWrapper,
	Tooltip,
	TooltipSvgWrapper,
	TooltipWrapper,
} from './styled';

import coffeeMachine from 'assets/img/home/howToUse/coffeeMachine.png';
import coffeeMachineMob from 'assets/img/home/howToUse/coffeeMachineMob.png';
import beforeBg from 'assets/img/home/howToUse/mask.png';
import PlusSvg from 'assets/svg/PlusSvg';
import { howToUseItems } from 'data';
import useMediaQuery from 'services/hooks/useMediaQuery';
import CloseTooltipSvg from 'assets/svg/CloseTooltipSvg';

interface ITooltipItem {
	name: string;
	type?: string;
	content: string | string[];
}

const tooltips: ITooltipItem[] = [
	{
		name: 'syrups',
		content: 'pages.home.syrupsToChoose',
	},
	{
		name: 'payment',
		type: 'list',
		content: [
			'pages.home.paymentInCoins',
			'pages.home.qrCode',
			'pages.home.cardPayment',
			'pages.home.deliveryOfChange',
		],
	},
	{
		name: 'cupLids',
		content: 'pages.home.cupLids',
	},
	{
		name: 'putCupMachine',
		content: 'pages.home.putTheCupInTheMachine',
	},
	{
		name: 'takeCup',
		content: 'pages.home.cups',
	},
	{
		name: 'trashWindow',
		content: 'pages.home.trashWindow',
	},
];

const HowToUse: React.FC = () => {
	const isTablet = useMediaQuery('(max-width: 800px)');
	const isDesktop = useMediaQuery('(max-width: 1600px)');
	const isSmallDesktop = useMediaQuery('(max-width: 1400px)');
	const isLaptop = useMediaQuery('(max-width: 1100px)');
	const isMobile = useMediaQuery('(max-width: 600px)');
	const isSmallMobile = useMediaQuery('(max-width: 480px)');
	const { t } = useTranslation();

	const [activeTooltip, setActiveTooltip] = useState<string | null>(null);

	const handleTooltipClick = (name: string) => {
		setActiveTooltip(prev => (prev === name ? null : name));
	};

	return (
		<Grid gap={40} justifyItems={isLaptop ? 'center' : ''}>
			<Container>
				{isTablet && (
					<DrinksMenuTitle>{t('pages.home.howToMakeADrink')}</DrinksMenuTitle>
				)}
			</Container>
			<HowToUseWrapper background={beforeBg}>
				{!isLaptop && (
					<HowToUseImgWrapper>
						<HowToUseImg src={coffeeMachine} />
						{tooltips.map((tooltip, index) => (
							<TooltipWrapper
								key={index}
								className={tooltip.name}
								isActive={activeTooltip === tooltip.name}
							>
								<TooltipSvgWrapper
									justify='center'
									onClick={() => handleTooltipClick(tooltip.name)}
									isActive={activeTooltip === tooltip.name}
								>
									{activeTooltip === tooltip.name ? (
										<CloseTooltipSvg />
									) : (
										<PlusSvg />
									)}
								</TooltipSvgWrapper>
								{activeTooltip === tooltip.name && (
									<Tooltip type={tooltip.type === 'list' && tooltip.type}>
										{tooltip.type === 'list' ? (
											<ul>
												{Array.isArray(tooltip.content) &&
													tooltip.content.map((item, idx) => (
														<li key={idx}>{t(item)}</li>
													))}
											</ul>
										) : (
											t(tooltip.content)
										)}
									</Tooltip>
								)}
							</TooltipWrapper>
						))}
					</HowToUseImgWrapper>
				)}
				<Grid gap={isTablet ? 40 : isSmallDesktop ? 80 : isDesktop ? 80 : 150}>
					<Flex direction={isSmallDesktop ? 'column' : 'row'}>
						{!isTablet && (
							<DrinksMenuTitle>
								{t('pages.home.howToMakeADrink')}
							</DrinksMenuTitle>
						)}
						<HowToUseDescription>
							{t('pages.home.theDrinksAreVeryEasyTo')}
						</HowToUseDescription>
					</Flex>
					<Grid gap={40}>
						<HowToUseItemsWrapper
							width={isLaptop ? '100%' : 'auto'}
							columns={isMobile ? 1 : isDesktop ? 2 : 3}
							align='stretch'
							justifyItems={isLaptop ? '' : 'start'}
						>
							{howToUseItems.map(item => (
								<Flex align='start' justify='start' gap={9} key={item.id}>
									<HowToUseItem gap={10} align='start'>
										<HowToUseItemImgWrapper align='center' justify='start'>
											<img src={item.img} alt={item.id.toString()} />
										</HowToUseItemImgWrapper>
										<Grid>
											<p>{t(item.description)}</p>
										</Grid>
									</HowToUseItem>
									<HowToUseItemNumber justify='center'>
										{item.id}
									</HowToUseItemNumber>
								</Flex>
							))}
						</HowToUseItemsWrapper>
						{isLaptop && !isSmallMobile && (
							<HowToUseImgWrapper>
								<HowToUseImg src={coffeeMachineMob} />
								{tooltips.map((tooltip, index) => (
									<TooltipWrapper
										key={index}
										className={tooltip.name}
										isActive={activeTooltip === tooltip.name}
									>
										<TooltipSvgWrapper
											justify='center'
											onClick={() => handleTooltipClick(tooltip.name)}
											isActive={activeTooltip === tooltip.name}
										>
											{activeTooltip === tooltip.name ? (
												<CloseTooltipSvg />
											) : (
												<PlusSvg />
											)}
										</TooltipSvgWrapper>
										{activeTooltip === tooltip.name && (
											<Tooltip type={tooltip.type === 'list' && tooltip.type}>
												{tooltip.type === 'list' ? (
													<ul>
														{Array.isArray(tooltip.content) &&
															tooltip.content.map((item, idx) => (
																<li key={idx}>{t(item)}</li>
															))}
													</ul>
												) : (
													t(tooltip.content)
												)}
											</Tooltip>
										)}
									</TooltipWrapper>
								))}
							</HowToUseImgWrapper>
						)}
					</Grid>
				</Grid>
			</HowToUseWrapper>
		</Grid>
	);
};

export default HowToUse;
