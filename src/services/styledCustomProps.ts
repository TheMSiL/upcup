const styledCustomPropsNames = [
	'isActive',
	'gradientBg',
	'justifyItems',
	'type',
];

export const styledCustomProps = {
	shouldForwardProp: (prop: string) => !styledCustomPropsNames.includes(prop),
};
