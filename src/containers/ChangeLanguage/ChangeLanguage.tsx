import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import {
	HeaderChangeLanguageIconWrapper,
	HeaderChangeLanguageItem,
	HeaderChangeLanguageItems,
	HeaderChangeLanguageWrapper,
} from 'components/Layout/components/Header/styled';

import ChangeLanguageSvg from 'assets/svg/ChangeLanguageSvg';
import { LANGUAGE_LIST } from 'constant/language';
import { getLanguageSelector } from 'selectors';
import { setLanguage } from 'slices/language';
import useMediaQuery from 'services/hooks/useMediaQuery';
import { Grid } from 'components/styled';

const ChangeLanguage: React.FC = () => {
	const [isActive, setIsActive] = useState(false);
	const language = useSelector(getLanguageSelector);
	const dispatch = useDispatch();
	const isSmallLaptop = useMediaQuery('(max-width: 1200px)');
	const isMobile = useMediaQuery('(max-width: 380px)');

	const toggleActive = () => {
		setIsActive(prev => !prev);
	};

	const handleLanguageChange =
		(lang: LANGUAGE_LIST) => (e: React.MouseEvent) => {
			e.stopPropagation();
			dispatch(setLanguage(lang));
			toggleActive();
		};

	return (
		<>
			{isSmallLaptop ? (
				<Grid columns={3} gap={isMobile ? 10 : 20}>
					{Object.entries(LANGUAGE_LIST).map(([_, value], index) => (
						<HeaderChangeLanguageItem
							isActive={value === language}
							onClick={handleLanguageChange(value)}
							key={index}
						>
							{value}
						</HeaderChangeLanguageItem>
					))}
				</Grid>
			) : (
				<HeaderChangeLanguageWrapper isActive={isActive}>
					<HeaderChangeLanguageIconWrapper onClick={toggleActive}>
						<ChangeLanguageSvg />
					</HeaderChangeLanguageIconWrapper>
					<HeaderChangeLanguageItems isActive={isActive} gap={9}>
						{Object.entries(LANGUAGE_LIST).map(([_, value], index) => (
							<HeaderChangeLanguageItem
								isActive={value === language}
								onClick={handleLanguageChange(value)}
								key={index}
							>
								{value}
							</HeaderChangeLanguageItem>
						))}
					</HeaderChangeLanguageItems>
				</HeaderChangeLanguageWrapper>
			)}
		</>
	);
};

export default ChangeLanguage;
