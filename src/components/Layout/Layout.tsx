import React, { useEffect } from 'react';

import Modal from 'containers/Modal';
import { Outlet, useLocation } from 'react-router-dom';
import Footer from './components/Footer';
import Header from './components/Header';
import { Wrapper } from './styled';

const Layout: React.FC = () => {
	const { pathname } = useLocation();

	useEffect(() => {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	}, [pathname]);

	return (
		<Wrapper width='100%' height='100%' direction='column' gap={0}>
			<Header />
			<main>
				<Outlet />
				<Modal />
			</main>
			<Footer />
		</Wrapper>
	);
};

export default Layout;
