import React from 'react';
import { useDispatch } from 'react-redux';

import { Container, Flex, Grid } from 'components/styled';
import {
	DrinkItem,
	DrinkItemDescription,
	DrinkItemDescriptionTitle,
	DrinkItemImg,
	DrinkItemInfo,
	DrinkItemInfoSizes,
	DrinkItemInfoTitle,
	DrinkItemPrice,
	DrinkItemReadMore,
	DrinksMenuDescription,
	DrinksMenuTitle,
	DrinksMenuWrapper,
} from './styled';

import { drinks, IDrink } from 'data';
import useMediaQuery from 'services/hooks/useMediaQuery';
import { openModal } from 'slices/modal';
import { useTranslation } from 'react-i18next';

const DrinksMenu: React.FC = () => {
	const dispatch = useDispatch();
	const isDesktop = useMediaQuery('(max-width: 1400px)');
	const isLaptop = useMediaQuery('(max-width: 1000px)');
	const isTablet = useMediaQuery('(max-width: 800px)');
	const isMobile = useMediaQuery('(max-width: 480px)');
	const isSmallMobile = useMediaQuery('(max-width: 360px)');

	const { t } = useTranslation();

	const handleOpenDrinkModal = (drink: IDrink) => () => {
		dispatch(openModal({ type: 'drinks', content: drink }));
	};

	return (
		<Grid gap={40}>
			{isTablet && (
				<Container>
					<DrinksMenuTitle>{t('pages.home.drinksMenu')}</DrinksMenuTitle>
				</Container>
			)}
			<DrinksMenuWrapper>
				<Grid gap={isMobile ? 20 : 60}>
					<Flex direction={isLaptop ? 'column' : 'row'}>
						{!isTablet && (
							<DrinksMenuTitle>{t('pages.home.drinksMenu')}</DrinksMenuTitle>
						)}
						<DrinksMenuDescription>
							{t('pages.home.hereAreTheDrinks')}
						</DrinksMenuDescription>
					</Flex>
					<Grid
						align='stretch'
						columns={
							isSmallMobile
								? 1
								: isTablet
								? 2
								: isLaptop
								? 3
								: isDesktop
								? 4
								: 5
						}
						gap={isMobile ? 10 : 20}
					>
						{drinks.map(drink => (
							<DrinkItem
								key={drink.name}
								onClick={isMobile ? handleOpenDrinkModal(drink) : undefined}
							>
								<DrinkItemPrice>
									{t('pages.home.from')} {drink.price} {''}
									{t('pages.home.shekels')}
								</DrinkItemPrice>
								<Grid>
									<Grid gap={isMobile ? 10 : 20}>
										<DrinkItemImg align='end' justify='center'>
											<img src={drink.image} alt={drink.title} />
										</DrinkItemImg>
										<DrinkItemInfo gap={0}>
											<DrinkItemInfoTitle>{t(drink.title)}</DrinkItemInfoTitle>
											{!isMobile && (
												<DrinkItemInfoSizes>
													{drink.sizes.join(', ')} {t('pages.home.ml')}
												</DrinkItemInfoSizes>
											)}
										</DrinkItemInfo>
									</Grid>
									{!isMobile && (
										<Grid gap={9} justifyItems='start'>
											<DrinkItemDescriptionTitle>
												{t('pages.home.description')}
											</DrinkItemDescriptionTitle>
											<DrinkItemDescription>
												{t(drink.description)}
											</DrinkItemDescription>
											<DrinkItemReadMore onClick={handleOpenDrinkModal(drink)}>
												{t('pages.home.readMore')}
											</DrinkItemReadMore>
										</Grid>
									)}
								</Grid>
							</DrinkItem>
						))}
					</Grid>
				</Grid>
			</DrinksMenuWrapper>
		</Grid>
	);
};

export default DrinksMenu;
