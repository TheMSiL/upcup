import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { Container, Flex, Grid } from 'components/styled';
import {
	FooterBottom,
	FooterLink,
	FooterListTitle,
	FooterLogoWrapper,
	FooterNavItems,
	FooterSupportDescription,
	FooterSupportName,
	FooterWrapper,
	IconWrapper,
} from './styled';

import logo from 'assets/img/logoFooter.png';
import FooterLanguageSvg from 'assets/svg/FooterLanguageSvg';
import FooterLogoMobSvg from 'assets/svg/FooterLogoMobSvg';
import FooterPhoneSvg from 'assets/svg/FooterPhoneSvg';
import { ROUTES } from 'constant/routes';
import { socialMedia } from 'data';
import useMediaQuery from 'services/hooks/useMediaQuery';
import { navItems } from '../Header/Header';

const Footer: React.FC = () => {
	const isDesktop = useMediaQuery('(max-width: 1480px)');
	const isSmallDesktop = useMediaQuery('(max-width: 1300px)');
	const isLaptop = useMediaQuery('(max-width: 1000px)');
	const isTablet = useMediaQuery('(max-width: 800px)');
	const isMobile = useMediaQuery('(max-width: 480px)');

	const { t } = useTranslation();

	return (
		<FooterWrapper>
			<Container>
				<Grid gap={45}>
					<Flex
						align='start'
						direction={isTablet ? 'column' : 'row'}
						justify='space-between'
					>
						<FooterLogoWrapper>
							{isLaptop ? <FooterLogoMobSvg /> : <img src={logo} alt='Logo' />}
						</FooterLogoWrapper>
						<Grid
							columns={isTablet ? 2 : 3}
							gap={isDesktop ? 35 : 100}
							align='start'
							width={isTablet ? '100%' : 'auto'}
						>
							<Grid gap={30}>
								{!isTablet && <FooterListTitle>UpCup</FooterListTitle>}
								<FooterNavItems
									as='ul'
									gap={8}
									justify='start'
									align='start'
									direction='column'
								>
									{navItems.map(item => (
										<li key={item.title}>
											<NavLink to={item.path}> {t(item.title)}</NavLink>
										</li>
									))}
								</FooterNavItems>
							</Grid>
							<Grid gap={30}>
								{!isTablet && (
									<FooterListTitle>
										{t('header.personalAccount')}
									</FooterListTitle>
								)}
								<FooterNavItems
									as='ul'
									gap={8}
									justify='start'
									align='start'
									direction='column'
								>
									<li>
										<NavLink to={ROUTES.LOGIN}>{t('header.login')}</NavLink>
									</li>
									<li>
										<NavLink to={ROUTES.REGISTER}>
											{t('header.register')}
										</NavLink>
									</li>
								</FooterNavItems>
							</Grid>
							<Grid
								gap={30}
								width={isTablet ? '100%' : 'auto'}
								style={isTablet ? { gridColumn: 'span 2' } : undefined}
							>
								{!isTablet && (
									<FooterListTitle>{t('footer.support')}</FooterListTitle>
								)}
								<Grid
									gap={30}
									columns={isMobile ? 1 : isTablet ? 2 : 1}
									style={isTablet ? { gridColumn: 'span 2' } : undefined}
								>
									<Grid gap={22}>
										<FooterSupportName>Rostislav</FooterSupportName>
										<Grid gap={10}>
											<Flex gap={24} justify='start'>
												<FooterPhoneSvg />
												<FooterSupportDescription>
													<a href='tel:+972 55 9751511'>+972 55 9751511</a>
												</FooterSupportDescription>
											</Flex>
											<Flex gap={24} justify='start'>
												<FooterLanguageSvg />
												<FooterSupportDescription>
													{t('footer.russian')}, English
												</FooterSupportDescription>
											</Flex>
										</Grid>
									</Grid>
									<Grid gap={22}>
										<FooterSupportName>Gennadiy</FooterSupportName>
										<Grid gap={10}>
											<Flex gap={24} justify='start'>
												<FooterPhoneSvg />
												<FooterSupportDescription>
													<a href='tel:+972 50 9706991'>+972 50 9706991</a>
												</FooterSupportDescription>
											</Flex>
											<Flex gap={24} justify='start'>
												<FooterLanguageSvg />
												<FooterSupportDescription>
													{t('footer.russian')}, עִ ברִ ית
												</FooterSupportDescription>
											</Flex>
										</Grid>
									</Grid>
								</Grid>
							</Grid>
						</Grid>
						{!isSmallDesktop && (
							<Grid gap={24}>
								<FooterListTitle>{t('footer.socialMedia')}</FooterListTitle>
								<Flex gap={30} justify='start'>
									{socialMedia.map((item, index) => (
										<IconWrapper
											as={Link}
											key={index}
											to={item.url}
											align='end'
											target='_blank'
											rel='noopener noreferrer'
										>
											<item.icon />
										</IconWrapper>
									))}
								</Flex>
							</Grid>
						)}
					</Flex>
					{isSmallDesktop && (
						<Flex gap={30} justify='start'>
							{socialMedia.map((item, index) => (
								<IconWrapper
									as={Link}
									key={index}
									to={item.url}
									align='end'
									target='_blank'
									rel='noopener noreferrer'
								>
									<item.icon />
								</IconWrapper>
							))}
						</Flex>
					)}
					<FooterBottom direction={isLaptop ? 'column' : 'row'}>
						<Flex
							direction={isTablet ? 'column' : 'row'}
							gap={isTablet ? 20 : 40}
							width={isTablet ? '100%' : 'auto'}
							align={isTablet ? 'start' : 'center'}
							justify='start'
						>
							<FooterLink to='/'>{t('footer.privacyPolicy')}</FooterLink>
							<FooterLink to='/'>{t('footer.certificatesOfKosher')}</FooterLink>
							<FooterLink to='/'>{t('footer.legalDocuments')}</FooterLink>
						</Flex>
						<p>2025</p>
					</FooterBottom>
				</Grid>
			</Container>
		</FooterWrapper>
	);
};

export default Footer;
