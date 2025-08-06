import React, { JSX, useEffect, useState } from 'react';

import { Flex, Grid } from 'components/styled';
import {
	BannerImg,
	BannerItemWrapper,
	BannerSlide,
	BannerSlideContent,
	BannerSlideItemsBottom,
	BannerSlideItemsTop,
	BannerSlideTitle,
	BannerStep,
	BannerSteps,
	BannerWrapper,
} from './styled';

import cup from 'assets/img/home/banner/cup.png';
import cupMob from 'assets/img/home/banner/cupMob.png';
import BottlesBannerSvg from 'assets/svg/BottlesBannerSvg';
import ClockBannerSvg from 'assets/svg/ClockBannerSvg';
import CoffeeBeansBannerSvg from 'assets/svg/CoffeeBeansBannerSvg';
import QualityBannerSvg from 'assets/svg/QualityBannerSvg';
import useMediaQuery from 'services/hooks/useMediaQuery';
import { useTranslation } from 'react-i18next';

interface SliderItem {
	id: number;
	title: string;
	titleOrange: string;
	img: string;
	img_mob: string;
	itemsTop: { icon: JSX.Element; text: string }[];
	itemsBottom: { icon: JSX.Element; text: string }[];
}

const sliderItems: SliderItem[] = [
	{
		id: 1,
		title: 'pages.home.coffeeToGo',
		titleOrange: 'pages.home.tastyAndEnergizing',
		img: cup,
		img_mob: cupMob,
		itemsTop: [
			{ icon: <CoffeeBeansBannerSvg />, text: 'pages.home.arabicaCoffeeBeans' },
			{ icon: <ClockBannerSvg />, text: 'pages.home.drinkIn' },
		],
		itemsBottom: [
			{ icon: <QualityBannerSvg />, text: 'pages.home.kosherIngredients' },
			{ icon: <BottlesBannerSvg />, text: 'pages.home.deliciousSyrups' },
		],
	},
	{
		id: 2,
		title: 'pages.home.nextGenerationCoffee',
		titleOrange: 'pages.home.alwaysNearby',
		img: cup,
		img_mob: cupMob,
		itemsTop: [
			{ icon: <CoffeeBeansBannerSvg />, text: 'pages.home.modernTechnologies' },
			{ icon: <ClockBannerSvg />, text: 'pages.home.open24' },
		],
		itemsBottom: [
			{ icon: <QualityBannerSvg />, text: 'pages.home.qualityControl' },
			{ icon: <BottlesBannerSvg />, text: 'pages.home.wideSelectionOfDrinks' },
		],
	},
	{
		id: 3,
		title: 'pages.home.greatCoffee',
		titleOrange: 'pages.home.savingsAndFlavor',
		img: cup,
		img_mob: cupMob,
		itemsTop: [
			{ icon: <CoffeeBeansBannerSvg />, text: 'pages.home.affordablePrices' },
			{ icon: <ClockBannerSvg />, text: 'pages.home.fastService' },
		],
		itemsBottom: [
			{ icon: <QualityBannerSvg />, text: 'pages.home.regularPromotions' },
			{ icon: <BottlesBannerSvg />, text: 'pages.home.bonusesForCustomers' },
		],
	},
];

const Banner: React.FC = () => {
	const [activeSlide, setActiveSlide] = useState(0);
	const isDesktop = useMediaQuery('(max-width: 1400px)');
	const isLaptop = useMediaQuery('(max-width: 1000px)');
	const isTablet = useMediaQuery('(max-width: 800px)');
	const isMobile = useMediaQuery('(max-width: 400px)');

	const { t } = useTranslation();

	useEffect(() => {
		const interval = setInterval(() => {
			setActiveSlide(prev => (prev + 1) % sliderItems.length);
		}, 5000);
		return () => clearInterval(interval);
	}, []);

	return (
		<Grid gap={60}>
			<BannerWrapper>
				<BannerSlide
					key={sliderItems[activeSlide].id}	
				>
					<BannerImg
						src={
							isTablet
								? sliderItems[activeSlide].img_mob
								: sliderItems[activeSlide].img
						}
						alt='Cup'
					/>
					<BannerSlideContent gap={67}>
						<BannerSlideTitle>
							<span>{t(sliderItems[activeSlide].titleOrange)}</span>
							{t(sliderItems[activeSlide].title)}
						</BannerSlideTitle>
						{!isLaptop && (
							<Grid gap={25}>
								<BannerSlideItemsTop gap={isDesktop ? 50 : 85} justify='start'>
									{sliderItems[activeSlide].itemsTop.map((topItem, index) => (
										<Flex key={index} gap={15}>
											{topItem.icon}
											<p>{t(topItem.text)}</p>
										</Flex>
									))}
								</BannerSlideItemsTop>
								<BannerSlideItemsBottom
									gap={isDesktop ? 50 : 85}
									justify='start'
								>
									{sliderItems[activeSlide].itemsBottom.map(
										(bottomItem, index) => (
											<Flex key={index} gap={15}>
												{bottomItem.icon}
												<p>{t(bottomItem.text)}</p>
											</Flex>
										)
									)}
								</BannerSlideItemsBottom>
							</Grid>
						)}
					</BannerSlideContent>
				</BannerSlide>
				<BannerSteps>
					{sliderItems.map((_, index) => (
						<BannerStep
							key={index}
							isActive={activeSlide === index}
							onClick={() => setActiveSlide(index)}
						/>
					))}
				</BannerSteps>
			</BannerWrapper>
			{isLaptop && (
				<Grid gap={40}>
					<Grid columns={isMobile ? 1 : 2} gap={20}>
						{sliderItems[activeSlide].itemsTop.map((topItem, index) => (
							<BannerItemWrapper justify='start' key={index} gap={20}>
								{topItem.icon}
								<p>{t(topItem.text)}</p>
							</BannerItemWrapper>
						))}
					</Grid>
					<Grid columns={isMobile ? 1 : 2} gap={20}>
						{sliderItems[activeSlide].itemsBottom.map((bottomItem, index) => (
							<BannerItemWrapper justify='start' key={index} gap={20}>
								{bottomItem.icon}
								<p>{t(bottomItem.text)}</p>
							</BannerItemWrapper>
						))}
					</Grid>
				</Grid>
			)}
		</Grid>
	);
};

export default Banner;
