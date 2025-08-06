import React from 'react';
import { NavLink } from 'react-router-dom';

import { Container, Flex, Grid } from 'components/styled';
import {
	CollaborationContent,
	CollaborationDescription,
	CollaborationItem,
	CollaborationItems,
	CollaborationLink,
	CollaborationLinkArrow,
	CollaborationTitle,
	CollaborationWrapper,
} from './styled';

import background from 'assets/img/home/collaborations/collaborationBg.png';
import bgMob from 'assets/img/home/collaborations/collaborationBgMob.png';
import ArrowLeftSvg from 'assets/svg/ArrowLeftSvg';
import WhiteCircleSvg from 'assets/svg/WhiteCircleSvg';
import { ROUTES } from 'constant/routes';
import { collaborationItems } from 'data';
import useMediaQuery from 'services/hooks/useMediaQuery';
import WhiteCircleSvgMob from 'assets/svg/WhiteCircleSvgMob';
import { useTranslation } from 'react-i18next';

const Collaboration: React.FC = () => {
	const isTablet = useMediaQuery('(max-width: 800px)');
	const isMobile = useMediaQuery('(max-width: 480px)');
	const { t } = useTranslation();

	return (
		<CollaborationWrapper background={isTablet ? bgMob : background}>
			<Container>
				<Flex
					align='stretch'
					direction={isTablet ? 'column' : 'row'}
					justify='start'
					gap={85}
				>
					<CollaborationContent gap={isMobile ? 40 : 50}>
						<Grid gap={isTablet ? 20 : 50}>
							<CollaborationTitle>
								{t('pages.home.cooperation')}
							</CollaborationTitle>
							<Grid>
								<CollaborationDescription>
									{t('pages.home.upCupCompanyOffers')}
								</CollaborationDescription>
								<CollaborationDescription>
									{t('pages.home.moreDetailed')}
								</CollaborationDescription>
							</Grid>
						</Grid>
						{isTablet && (
							<CollaborationItems>
								{collaborationItems.map(({ img, text, className }) => (
									<CollaborationItem
										key={className}
										className={className}
										align='start'
										justify='start'
										gap={isMobile ? 10 : 5}
									>
										<img src={img} alt={className} />
										<Flex align='start' justify='start' gap={6}>
											{isMobile ? <WhiteCircleSvgMob /> : <WhiteCircleSvg />}
											<p>{t(text)}</p>
										</Flex>
									</CollaborationItem>
								))}
							</CollaborationItems>
						)}
						<CollaborationLink
							justify={isTablet ? 'center' : 'start'}
							as={NavLink}
							gap={10}
							to={ROUTES.PARTNERSHIP}
						>
							{t('pages.home.moreDetails')}
							{isTablet ? (
								<ArrowLeftSvg />
							) : (
								<CollaborationLinkArrow justify='end' gap={0}>
									<ArrowLeftSvg />
								</CollaborationLinkArrow>
							)}
						</CollaborationLink>
					</CollaborationContent>

					{!isTablet && (
						<CollaborationItems>
							{collaborationItems.map(({ img, text, className }) => (
								<CollaborationItem
									key={className}
									className={className}
									align='start'
									justify='start'
									gap={0}
								>
									<img src={img} alt={className} />
									<Flex align='start' justify='start' gap={6}>
										<WhiteCircleSvg />
										<p>{t(text)}</p>
									</Flex>
								</CollaborationItem>
							))}
						</CollaborationItems>
					)}
				</Flex>
			</Container>
		</CollaborationWrapper>
	);
};

export default Collaboration;
