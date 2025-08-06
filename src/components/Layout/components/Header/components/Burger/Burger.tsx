import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { Container, Flex, Grid } from 'components/styled';
import {
	BurgerBtn,
	BurgerBtnOrange,
	BurgerContactsText,
	BurgerContent,
	BurgerLink,
	BurgerLinkArrowWrapper,
	BurgerLinks,
	BurgerSectionTitle,
	BurgerSocialIconWrapper,
	BurgerWrapper,
} from './styled';
import { BurgerIconWrapper, HeaderLogoWrapper } from '../../styled';

import BurgerLinkArrowSvg from 'assets/svg/BurgerLinkArrowSvg';
import FooterLanguageSvg from 'assets/svg/FooterLanguageSvg';
import FooterPhoneSvg from 'assets/svg/FooterPhoneSvg';
import { ROUTES } from 'constant/routes';
import ChangeLanguage from 'containers/ChangeLanguage';

import BurgerIconSvg from 'assets/svg/BurgerIconSvg';
import CloseBurgerSvg from 'assets/svg/CloseBurgerSvg';
import LogoMobSvg from 'assets/svg/LogoMobSvg';
import { socialMedia } from 'data';
import useMediaQuery from 'services/hooks/useMediaQuery';
import { navItems } from '../../Header';

interface BurgerProps {
	pathname: string;
	isBurgerOpen: boolean;
	toggleBurger: () => void;
}

const Burger: React.FC<BurgerProps> = ({
	pathname,
	isBurgerOpen,
	toggleBurger,
}) => {
	const { t } = useTranslation();
	const isTablet = useMediaQuery('(max-width: 800px)');
	const isSmallMobile = useMediaQuery('(max-width: 380px)');

	return (
		<BurgerWrapper isActive={isBurgerOpen}>
			<Container>
				<BurgerContent gap={30} align='start'>
					<Flex gap={15} height={isTablet ? '89px' : '70px'} justify='end' align='center'>
						{isTablet && (
							<HeaderLogoWrapper>
								<LogoMobSvg />
							</HeaderLogoWrapper>
						)}
						<BurgerIconWrapper onClick={toggleBurger}>
							{isBurgerOpen ? <CloseBurgerSvg /> : <BurgerIconSvg />}
						</BurgerIconWrapper>
					</Flex>
					<BurgerLinks gap={15}>
						{navItems.map(item => (
							<BurgerLink
								to={item.path}
								isActive={item.path === pathname}
								key={item.path}
							>
								{t(item.title)}
								<BurgerLinkArrowWrapper>
									<BurgerLinkArrowSvg />
								</BurgerLinkArrowWrapper>
							</BurgerLink>
						))}
					</BurgerLinks>
					<BurgerLinks gap={30}>
						<BurgerSectionTitle>
							{t('header.personalAccount')}
						</BurgerSectionTitle>
						<Grid columns={isSmallMobile ? 1 : 2} gap={15}>
							<BurgerBtn to={ROUTES.LOGIN}>{t('header.login')}</BurgerBtn>
							<BurgerBtnOrange to={ROUTES.REGISTER}>
								{t('header.register')}
							</BurgerBtnOrange>
						</Grid>
					</BurgerLinks>
					<BurgerLinks gap={30}>
						<BurgerSectionTitle>{t('header.language')}</BurgerSectionTitle>
						<ChangeLanguage />
					</BurgerLinks>
					<Grid gap={30}>
						<Grid gap={30}>
							<BurgerSectionTitle> {t('header.contacts')}</BurgerSectionTitle>
							<Grid columns={isSmallMobile ? 1 : 2}>
								<Grid gap={12}>
									<BurgerContactsText>Rostislav</BurgerContactsText>
									<Grid gap={10}>
										<Flex justify='start' gap={9}>
											<FooterPhoneSvg />
											<BurgerContactsText>
												<a href='tel:+972 55 9751511'> +972 55 9751511</a>
											</BurgerContactsText>
										</Flex>
										<Flex justify='start' gap={9}>
											<FooterLanguageSvg />
											<BurgerContactsText>
												{t('footer.russian')}, English
											</BurgerContactsText>
										</Flex>
									</Grid>
								</Grid>
								<Grid gap={12}>
									<BurgerContactsText>Gennadiy</BurgerContactsText>
									<Grid gap={10}>
										<Flex justify='start' gap={9}>
											<FooterPhoneSvg />
											<BurgerContactsText>
												<a href='tel:+972 50 9706991'> +972 50 9706991</a>
											</BurgerContactsText>
										</Flex>
										<Flex justify='start' gap={9}>
											<FooterLanguageSvg />
											<BurgerContactsText>
												{t('footer.russian')}, עִ ברִ ית
											</BurgerContactsText>
										</Flex>
									</Grid>
								</Grid>
							</Grid>
						</Grid>
						<Flex justify='start' gap={25}>
							{socialMedia.map((item, index) => (
								<BurgerSocialIconWrapper
									key={index}
									as={Link}
									to={item.url}
									align='end'
									target='_blank'
									rel='noopener noreferrer'
								>
									<item.icon />
								</BurgerSocialIconWrapper>
							))}
						</Flex>
					</Grid>
				</BurgerContent>
			</Container>
		</BurgerWrapper>
	);
};

export default Burger;
