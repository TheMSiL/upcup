import React from 'react';

import { Grid } from 'components/styled';
import { DrinksMenuTitle } from 'pages/Home/components/DrinksMenu/styled';
import {
	PartnershipVariablesItem,
	PartnershipVariablesItemDescription,
	PartnershipVariablesItemImg,
	PartnershipVariablesItemNumber,
	PartnershipVariablesItems,
	PartnershipVariablesItemSubDescription,
	PartnershipVariablesItemTitle,
} from './styled';

import buy from 'assets/img/partnership/buy.png';
import coffee from 'assets/img/partnership/coffee.png';
import location from 'assets/img/partnership/location.png';
import partner from 'assets/img/partnership/partner.png';
import useMediaQuery from 'services/hooks/useMediaQuery';

import buyMob from 'assets/img/partnership/buyMob.png';
import coffeeMob from 'assets/img/partnership/coffeeMob.png';
import locationMob from 'assets/img/partnership/locationMob.png';
import partnerMob from 'assets/img/partnership/partnerMob.png';
import { useTranslation } from 'react-i18next';

interface VariableItem {
	id: number;
	img: string;
	img_mob: string;
	title: string;
	description: string | string[];
	sub_description?: {
		title: string;
		items: string[];
	} | null;
}

const variablesItems: VariableItem[] = [
	{
		id: 1,
		img: location,
		img_mob: locationMob,
		title: 'pages.cooperation.youProvideAPlacementLocation',
		description: 'pages.cooperation.weInstallASelfService',
	},
	{
		id: 2,
		img: partner,
		img_mob: partnerMob,
		title: 'pages.cooperation.franchisePartner',
		description: 'pages.cooperation.youGetTheFullSetup',
		sub_description: {
			title: 'pages.cooperation.weOfferYou',
			items: [
				'pages.cooperation.professionalMarketing',
				'pages.cooperation.consistentQuality',
				'pages.cooperation.fullControl',
				'pages.cooperation.motivationProgram',
				'pages.cooperation.price45000',
				'pages.cooperation.specialOffer',
			],
		},
	},
	{
		id: 3,
		img: coffee,
		img_mob: coffeeMob,
		title: 'pages.cooperation.rental',
		description: [
			'pages.cooperation.youCanRentOurCoffee',
			'pages.cooperation.youllAlsoReceive',
		],
	},
	{
		id: 4,
		img: buy,
		img_mob: buyMob,
		title: 'pages.cooperation.purchase',
		description: [
			'pages.cooperation.youCanPurchaseOurProfessional',
			'pages.cooperation.youllAlsoReceive',
		],
	},
];

const PartnershipVariables: React.FC = () => {
	const isLaptop = useMediaQuery('(max-width: 1000px)');
	const isTablet = useMediaQuery('(max-width: 800px)');
	const isMobile = useMediaQuery('(max-width: 480px)');

	const { t } = useTranslation();

	return (
		<Grid gap={isTablet ? 70 : 90}>
			<DrinksMenuTitle>
				{t('pages.cooperation.cooperationOptions')}
			</DrinksMenuTitle>
			<PartnershipVariablesItems
				columns={isLaptop ? 1 : 2}
				gap={isLaptop ? 70 : 18}
				align='start'
			>
				{variablesItems.map(item => (
					<PartnershipVariablesItem key={item.id} gap={isTablet ? 30 : 50}>
						<PartnershipVariablesItemNumber>
							{item.id}
						</PartnershipVariablesItemNumber>
						<PartnershipVariablesItemImg
							isActive={item.id === 3}
							src={isMobile ? item.img_mob : item.img}
							alt={item.title}
						/>
						<PartnershipVariablesItemTitle>
							{t(item.title)}
						</PartnershipVariablesItemTitle>
						<Grid>
							<PartnershipVariablesItemDescription gap={10}>
								{Array.isArray(item.description)
									? item.description.map((desc, index) => (
											<p key={index}>{t(desc)}</p>
									  ))
									: t(item.description)}
							</PartnershipVariablesItemDescription>
							{item.sub_description && (
								<PartnershipVariablesItemSubDescription gap={10}>
									<h5>{t(item.sub_description.title)}</h5>
									<Grid as='ul' gap={10}>
										{item.sub_description.items.map((subItem, index) => (
											<li key={index}>{t(subItem)}</li>
										))}
									</Grid>
								</PartnershipVariablesItemSubDescription>
							)}
						</Grid>
					</PartnershipVariablesItem>
				))}
			</PartnershipVariablesItems>
		</Grid>
	);
};

export default PartnershipVariables;
