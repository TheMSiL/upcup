import React, { useRef } from 'react';

import { Container, Grid } from 'components/styled';
import {
	HomeAfterBottomImg,
	HomeAfterMiddleImg,
	HomeAfterTopImg,
} from './styled';

import homeAfterMiddle from 'assets/img/home/homeAfterMiddle.png';
import homeAfterTop from 'assets/img/home/homeAfterTop.png';
import Banner from './components/Banner';
import DrinksMenu from './components/DrinksMenu';
import HowToUse from './components/HowToUse';
import OurLocations from './components/OurLocations';
import Collaboration from './components/Collaboration';
import About from './components/About';
import HomeAfterBottom from 'assets/img/home/homeAfterBottom.png';
import useMediaQuery from 'services/hooks/useMediaQuery';
import OurSocial from './components/OurSocial';

const Home: React.FC = () => {
	const drinksMenuRef = useRef<HTMLDivElement>(null);
	const isMobile = useMediaQuery('(max-width: 600px)');

	const handleScrollToDrinksMenu = () => {
		drinksMenuRef.current?.scrollIntoView({ behavior: 'smooth' });
	};

	return (
		<div>
			<HomeAfterTopImg src={homeAfterTop} />
			<Grid gap={isMobile ? 40 : 110}>
				<Container>
					<Grid gap={60}>
						<Banner />
						<div ref={drinksMenuRef}>
							<DrinksMenu />
						</div>
						<HowToUse />
					</Grid>
				</Container>
				<OurLocations />
			</Grid>
			<Collaboration />
			<About onScrollToDrinksMenu={handleScrollToDrinksMenu} />
			<OurSocial />
			<HomeAfterMiddleImg src={homeAfterMiddle} />
			<HomeAfterBottomImg src={HomeAfterBottom} />
		</div>
	);
};

export default Home;
