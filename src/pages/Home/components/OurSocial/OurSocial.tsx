import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

import { Container, Flex, Grid } from 'components/styled';
import { DrinksMenuTitle } from '../DrinksMenu/styled';
import {
	OurSocialImage,
	OurSocialImageWrapper,
	OurSocialInfo,
	OurSocialWrapper,
} from './styled';

import first from 'assets/img/home/ourSocial/first.png';
import second from 'assets/img/home/ourSocial/second.png';
import third from 'assets/img/home/ourSocial/third.png';
import arrow from 'assets/img/home/ourSocial/arrow.png';
import arrowMob from 'assets/img/home/ourSocial/arrowMob.png';
import InstSvg from 'assets/svg/InstSvg';
import useMediaQuery from 'services/hooks/useMediaQuery';

const images = [first, second, third];

const OurSocial: React.FC = () => {
	const { t } = useTranslation();
	const isDesktop = useMediaQuery('(max-width: 1430px)');
	const isLaptop = useMediaQuery('(max-width: 1000px)');
	const isTablet = useMediaQuery('(max-width: 700px)');
	const [currentIndex, setCurrentIndex] = useState(0);

	useEffect(() => {
		const interval = setInterval(() => {
			setCurrentIndex(prev => (prev + 1) % images.length);
		}, 3000);

		return () => clearInterval(interval);
	}, []);

	return (
		<OurSocialWrapper>
			<Container>
				<Grid gap={40}>
					{!isTablet && (
						<DrinksMenuTitle>
							{t('pages.home.weInSocialNetworks')}
						</DrinksMenuTitle>
					)}
					{isDesktop && (
						<OurSocialInfo gap={30}>
							<h3>{t('pages.home.stayUpToDate')}</h3>
							<p>{t('pages.home.subscribeDontMiss')}</p>
							<Flex
								as={Link}
								target='_blank'
								to='#'
								justify='start'
								gap={10}
								align='center'
							>
								<InstSvg />
								<span>upcup.co</span>
							</Flex>
							<img src={isTablet ? arrowMob : arrow} />
						</OurSocialInfo>
					)}
					{!isTablet ? (
						<Flex align='stretch' justify='center' gap={26}>
							<img src={first} />
							{!isLaptop && <img src={second} />}
							{!isDesktop && (
								<OurSocialInfo gap={30}>
									<h3>{t('pages.home.stayUpToDate')}</h3>
									<p>{t('pages.home.subscribeDontMiss')}</p>
									<Flex
										as={Link}
										target='_blank'
										to='#'
										justify='start'
										gap={10}
										align='center'
									>
										<InstSvg />
										<span>upcup.co</span>
									</Flex>
									<img src={arrow} />
								</OurSocialInfo>
							)}
							<img src={third} />
						</Flex>
					) : (
						<OurSocialImageWrapper justify='center' align='center'>
							{images.map((src, index) => (
								<OurSocialImage
									key={index}
									src={src}
									isActive={index === currentIndex}
									alt={`social ${index}`}
								/>
							))}
						</OurSocialImageWrapper>
					)}
				</Grid>
			</Container>
		</OurSocialWrapper>
	);
};

export default OurSocial;
