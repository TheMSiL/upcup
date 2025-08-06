import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { Container, Flex } from 'components/styled';
import {
	BurgerIconWrapper,
	HeaderBtn,
	HeaderLogoWrapper,
	HeaderNavItem,
	HeaderWrapper,
} from './styled';

import LogoMobSvg from 'assets/svg/LogoMobSvg';
import LogoSvg from 'assets/svg/LogoSvg';
import { ROUTES } from 'constant/routes';
import ChangeLanguage from 'containers/ChangeLanguage';
import useMediaQuery from 'services/hooks/useMediaQuery';
import Burger from './components/Burger';
import BurgerIconSvg from 'assets/svg/BurgerIconSvg';
import HomeSvg from 'assets/svg/HomeSvg';
import CooperationSvg from 'assets/svg/CooperationSvg';
import CartSvg from 'assets/svg/CartSvg';
import FavoritesSvg from 'assets/svg/FavoritesSvg';
import { NavLink } from 'react-router-dom';
import UserSvg from 'assets/svg/UserSvg';
import ShopSvg from 'assets/svg/ShopSvg';

interface INavItem {
	title: string;
	path: string;
	icon: React.FC;
}

export const navItems: INavItem[] = [
	{
		title: 'header.home',
		path: ROUTES.HOME,
		icon: HomeSvg,
	},
	{
		title: 'header.cooperation',
		path: ROUTES.PARTNERSHIP,
		icon: CooperationSvg,
	},
	{
		title: 'header.shop',
		path: ROUTES.SHOP,
		icon: ShopSvg,
	},
	{
		title: 'header.basket',
		path: ROUTES.CART,
		icon: CartSvg,
	},
	{
		title: 'header.favorites',
		path: ROUTES.FAVORITES,
		icon: FavoritesSvg,
	},
];

const Header: React.FC = () => {
	const { pathname } = useLocation();
	const [isBurgerOpen, setIsBurgerOpen] = useState(false);
	const isDesktop = useMediaQuery('(max-width: 1460px)');
	const isLaptop = useMediaQuery('(max-width: 1200px)');
	const isTablet = useMediaQuery('(max-width: 800px)');
	const { t } = useTranslation();

	const toggleBurger = () => {
		setIsBurgerOpen(prev => !prev);
	};

	useEffect(() => {
		if (isBurgerOpen) {
			document.body.style.overflow = 'hidden';
		} else {
			document.body.style.overflow = 'auto';
		}
	}, [isBurgerOpen]);

	useEffect(() => {
		if (isBurgerOpen) {
			setIsBurgerOpen(false);
		}
	}, [pathname]);

	return (
		<>
			<HeaderWrapper>
				<Container>
					<Flex gap={isDesktop ? 15 : 30}>
						<HeaderLogoWrapper>
							{isTablet ? <LogoMobSvg /> : <LogoSvg />}
						</HeaderLogoWrapper>
						{!isLaptop ? (
							<>
								<nav>
									<Flex as='ul' gap={isDesktop ? 25 : 40}>
										{navItems.map(item => (
											<li key={item.path}>
												<HeaderNavItem
													isActive={item.path === pathname}
													gap={10}
													to={item.path}
													as={NavLink}
												>
													<item.icon />
													<p>{t(item.title)}</p>
												</HeaderNavItem>
											</li>
										))}
									</Flex>
								</nav>
								<Flex>
									<ChangeLanguage />
									{isDesktop ? (
										<UserSvg />
									) : (
										<HeaderBtn to={ROUTES.PROFILE}>{t('header.personalAccount')}</HeaderBtn>
									)}
								</Flex>
							</>
						) : (
							<BurgerIconWrapper onClick={toggleBurger}>
								<BurgerIconSvg />
							</BurgerIconWrapper>
						)}
					</Flex>
				</Container>
			</HeaderWrapper>
			{isLaptop && (
				<Burger
					isBurgerOpen={isBurgerOpen}
					pathname={pathname}
					toggleBurger={toggleBurger}
				/>
			)}
		</>
	);
};

export default Header;
