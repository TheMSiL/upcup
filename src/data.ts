import americano from 'assets/img/home/drinksMenu/americano.png';
import cappuccino from 'assets/img/home/drinksMenu/cappuccino.png';
import chocolate from 'assets/img/home/drinksMenu/chocolate.png';
import doubleRistretto from 'assets/img/home/drinksMenu/doubleRistretto.png';
import espresso from 'assets/img/home/drinksMenu/espresso.png';
import flat from 'assets/img/home/drinksMenu/flat.png';
import latte from 'assets/img/home/drinksMenu/latte.png';
import macchiato from 'assets/img/home/drinksMenu/macchiato.png';
import milk from 'assets/img/home/drinksMenu/milk.png';
import mocha from 'assets/img/home/drinksMenu/mocha.png';
import ristretto from 'assets/img/home/drinksMenu/ristretto.png';
import withMilk from 'assets/img/home/drinksMenu/withMilk.png';

import howToUseFirst from 'assets/img/home/howToUse/items/first.png';
import howToUseFifth from 'assets/img/home/howToUse/items/five.png';
import howToUseFourth from 'assets/img/home/howToUse/items/four.png';
import howToUseSecond from 'assets/img/home/howToUse/items/second.png';
import howToUseSixth from 'assets/img/home/howToUse/items/six.png';
import howToUseThird from 'assets/img/home/howToUse/items/third.png';

import buy from 'assets/img/home/collaborations/buy.png';
import franchise from 'assets/img/home/collaborations/franchise.png';
import location from 'assets/img/home/collaborations/location.png';
import rent from 'assets/img/home/collaborations/rent.png';

import FaceBookSvg from 'assets/svg/FaceBookSvg';
import InstSvg from 'assets/svg/InstSvg';
import TickSvg from "./assets/svg/TiticSvg";

export interface IDrink {
	name: string;
	image: string;
	description: string;
	title: string;
	price: number;
	sizes: string[];
}

export const drinks: IDrink[] = [
	{
		name: 'espresso',
		image: espresso,
		description: 'pages.home.aStrongCoffee',
		title: 'pages.home.espresso',
		price: 5,
		sizes: ['02', '03', '04'],
	},
	{
		name: 'double-espresso',
		image: espresso,
		description: 'pages.home.aStrongCoffeeDoubleShot',
		title: 'pages.home.espresso2x',
		price: 7,
		sizes: ['02', '03', '04'],
	},
	{
		name: 'espresso-milk',
		image: withMilk,
		description: 'pages.home.thisDrinkCombines',
		title: 'pages.home.espressoWithMilk',
		price: 6,
		sizes: ['02', '03', '04'],
	},
	{
		name: 'cappuccino',
		image: cappuccino,
		description: 'pages.home.aMixOfEspressoMilk',
		title: 'pages.home.cappuccino',
		price: 10,
		sizes: ['02', '03', '04'],
	},
	{
		name: 'americano',
		image: americano,
		description: 'pages.home.espressoDiluted',
		title: 'pages.home.americano',
		price: 8,
		sizes: ['02', '03', '04'],
	},
	{
		name: 'americano-milk',
		image: withMilk,
		description: 'pages.home.americanoIsEspressoDiluted',
		title: 'pages.home.americanoWithMilk',
		price: 10,
		sizes: ['02', '03', '04'],
	},
	{
		name: 'macchiato',
		image: macchiato,
		description: 'pages.home.espressoWithASmall',
		title: 'pages.home.macchiato',
		price: 6,
		sizes: ['02', '03', '04'],
	},
	{
		name: 'flat-white',
		image: flat,
		description: 'pages.home.aBalancedDrink',
		title: 'pages.home.flatWhite',
		price: 11,
		sizes: ['02', '03', '04'],
	},
	{
		name: 'mocha',
		image: mocha,
		description: 'pages.home.latterWithChocolateSyrup',
		title: 'pages.home.mocha',
		price: 10,
		sizes: ['02', '03', '04'],
	},
	{
		name: 'latte',
		image: latte,
		description: 'pages.home.espressoWithALarge',
		title: 'pages.home.latte',
		price: 10,
		sizes: ['02', '03', '04'],
	},
	{
		name: 'ristretto',
		image: ristretto,
		description: 'pages.home.aDarkAndRichCoffee',
		title: 'pages.home.ristretto',
		price: 5,
		sizes: ['02', '03', '04'],
	},
	{
		name: 'double-ristretto',
		image: doubleRistretto,
		description: 'pages.home.aDarkAndRichCoffeeDoubleShot',
		title: 'pages.home.ristretto2x',
		price: 7,
		sizes: ['02', '03', '04'],
	},
	{
		name: 'chocolate',
		image: chocolate,
		description: 'pages.home.aFavoriteForBothKids',
		title: 'pages.home.hotChocolate',
		price: 12,
		sizes: ['02', '03', '04'],
	},
	{
		name: 'milk',
		image: milk,
		description: 'pages.home.hotMilk',
		title: 'pages.home.milk',
		price: 5,
		sizes: ['02', '03', '04'],
	},
];


interface IHowToUseItem {
	id: number;
	img: string;
	description: string;
}

export const howToUseItems: IHowToUseItem[] = [
	{
		id: 1,
		img: howToUseFirst,
		description:
			'pages.home.takeACup',
	},
	{
		id: 2,
		img: howToUseSecond,
		description:
			'pages.home.selectYourPreferredCoffee',
	},
	{
		id: 3,
		img: howToUseThird,
		description: 'pages.home.payForYourDrink',
	},
	{
		id: 4,
		img: howToUseFourth,
		description:
			'pages.home.waitForYourCoffee',
	},
	{
		id: 5,
		img: howToUseFifth,
		description:
			'pages.home.youCanAlsoUseOurFreeSyrups',
	},
	{
		id: 6,
		img: howToUseSixth,
		description: 'pages.home.yourPerfectCoffeeIsReady',
	},
];

interface ICollaborationItem {
	img: string;
	text: string;
	className: string;
}

export const collaborationItems: ICollaborationItem[] = [
	{
		img: location,
		text: 'pages.home.providePlacement',
		className: 'collaboration_item-1',
	},
	{
		img: franchise,
		text: 'pages.home.partnerFranchise',
		className: 'collaboration_item-2',
	},
	{ img: buy, text: 'pages.home.purchase', className: 'collaboration_item-3' },
	{ img: rent, text: 'pages.home.rent', className: 'collaboration_item-4' },
];

interface ISocialMedia {
	url: string;
	icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export const socialMedia: ISocialMedia[] = [
	{
		url: 'https://www.tiktok.com/@upcupcupofcoffee?_t=ZS-8wtjBysgiEk&_r=1',
		icon: TickSvg,
	},
	{
		url: 'https://www.instagram.com/up_cup_?igsh=MWFwamdib2pmdnZwdg%3D%3D&utm_source=qr',
		icon: InstSvg,
	},
	{
		url: 'https://www.facebook.com/share/1HE3qNNi4V/?mibextid=wwXIfr',
		icon: FaceBookSvg,
	},
	// {
	// 	url: '#',
	// 	icon: LinkedinSvg,
	// },
];
