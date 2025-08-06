import React from 'react';
import { useTranslation } from 'react-i18next';

import { Container, Grid } from 'components/styled';
import { AboutButton, AboutDescription, AboutWrapper } from './styled';
import { DrinksMenuTitle } from '../DrinksMenu/styled';

import aboutImg from 'assets/img/home/about.png';
import useMediaQuery from 'services/hooks/useMediaQuery';
import ArrowTopSvg from 'assets/svg/ArrowTopSvg';

type AboutProps = {
	onScrollToDrinksMenu: () => void;
};

const About: React.FC<AboutProps> = ({ onScrollToDrinksMenu }) => {
	const isTablet = useMediaQuery('(max-width: 800px)');
	const { t } = useTranslation();

	return (
		<AboutWrapper>
			<Container>
				<Grid gap={40}>
					{isTablet && (
						<DrinksMenuTitle>{t('pages.home.aboutUs')}</DrinksMenuTitle>
					)}
					<Grid columns={isTablet ? 1 : 2}>
						<Grid gap={isTablet ? 40 : 73} style={{ order: isTablet ? 2 : 1 }}>
							<Grid gap={16}>
								{!isTablet && (
									<DrinksMenuTitle>{t('pages.home.aboutUs')}</DrinksMenuTitle>
								)}
								<AboutDescription gap={10}>
									<p>{t('pages.home.usuallyPeopleCome')}</p>
									<p>{t('pages.home.butForUs')}</p>
									<p>{t('pages.home.theSecret')}</p>
								</AboutDescription>
							</Grid>
							<AboutButton onClick={onScrollToDrinksMenu}>
								{isTablet ? t('pages.home.up') : t('pages.home.toTheDrinks')}
								{isTablet ? <ArrowTopSvg/> : null}
							</AboutButton>
						</Grid>
						<img src={aboutImg} alt='about' />
					</Grid>
				</Grid>
			</Container>
		</AboutWrapper>
	);
};

export default About;
