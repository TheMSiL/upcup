import React from 'react';
import { useSelector } from 'react-redux';

import { Container, Grid } from 'components/styled';
import {
	PartnershipAbout,
	PartnershipAboutDescription,
	PartnershipAboutTitle,
	PartnershipAfterBottomImg,
	PartnershipAfterTopImg,
	PartnershipBanner,
	PartnerShipDrinkItem,
	PartnerShipDrinkItemWrapper,
	PartnershipImgMob,
	PartnershipPromoImgWrapper,
	PartnershipPromoTitle,
	PartnershipWrapper,
} from './styled';

import partnershipImgEN from 'assets/img/partnership/partnershipImgEN.png';
import partnershipImgMob from 'assets/img/partnership/partnershipImgMob.png';
import partnershipImgRU from 'assets/img/partnership/partnershipImgRU.png';
import partnershipAfterTop from 'assets/img/partnership/partnershipAfterTop.png';
import partnershipAfterBottom from 'assets/img/partnership/partnershipAfterBottom.png';
import { getLanguageSelector } from 'selectors';
import useMediaQuery from 'services/hooks/useMediaQuery';
import PartnershipVariables from './components/PartnershipVariables';
import PartnerShipCircleSvg from 'assets/svg/PartnerShipCircleSvg';
import { useTranslation } from 'react-i18next';

const drinksList = [
	{
		title: 'pages.home.ristretto',
	},
	{
		title: 'pages.home.espresso',
		tail: 'pages.cooperation.withOrWithoutMilk',
	},
	{
		title: 'Американо',
		tail: 'pages.cooperation.withOrWithoutMilk',
	},
	{
		title: 'pages.home.cappuccino',
	},
	{
		title: 'pages.home.latte',
	},
	{
		title: 'pages.home.latteMacchiato',
	},
	{
		title: 'pages.home.mocha',
	},
	{
		title: 'pages.home.chocolate',
	},
	{
		title: 'pages.cooperation.andMuchMoreInDifferentSizes',
	},
];

const Partnership: React.FC = () => {
	const language = useSelector(getLanguageSelector);
	const isTablet = useMediaQuery('(max-width: 800px)');
	const isMobile = useMediaQuery('(max-width: 480px)');

	const { t } = useTranslation();

	return (
		<PartnershipWrapper>
			<PartnershipAfterTopImg src={partnershipAfterTop} />
			<PartnershipAfterBottomImg src={partnershipAfterBottom} />

			<Container>
				<Grid gap={isTablet ? 40 : 80}>
					<PartnershipBanner>
						<h2>{t('header.cooperation')}</h2>
					</PartnershipBanner>
					<Grid gap={50}>
						<PartnershipAbout gap={27}>
							<PartnershipAboutTitle>
								{t('pages.cooperation.selfServiceCoffeeStation')}
							</PartnershipAboutTitle>
							<PartnershipAboutDescription gap={10}>
								<p>{t('pages.cooperation.upcupIsAnInnovative')}</p>
								<p>{t('pages.cooperation.upcupStationsAreEquipped')}</p>
							</PartnershipAboutDescription>
						</PartnershipAbout>
						<Grid gap={70}>
							<Grid gap={isTablet ? 35 : 0}>
								{isTablet && <PartnershipImgMob src={partnershipImgMob} />}
								<Grid>
									<PartnershipPromoTitle>
										{t('pages.cooperation.theMachine')}
									</PartnershipPromoTitle>
									{isTablet && (
										<Grid columns={isMobile ? 1 : 2} gap={30} align='start'>
											{drinksList.map((drink, index) => (
												<PartnerShipDrinkItemWrapper
													isActive={index === drinksList.length - 1}
													key={index}
													justify='start'
													gap={10}
												>
													<PartnerShipCircleSvg />
													<PartnerShipDrinkItem>
														{t(drink.title)}
														{drink.tail && <span>{t(drink.tail)}</span>}
													</PartnerShipDrinkItem>
												</PartnerShipDrinkItemWrapper>
											))}
										</Grid>
									)}
								</Grid>
								{!isTablet && (
									<PartnershipPromoImgWrapper>
										{language === 'rus' && <img src={partnershipImgRU} />}
										{language === 'eng' && <img src={partnershipImgEN} />}
									</PartnershipPromoImgWrapper>
								)}
							</Grid>
							<PartnershipVariables />
						</Grid>
					</Grid>
				</Grid>
			</Container>
		</PartnershipWrapper>
	);
};

export default Partnership;
