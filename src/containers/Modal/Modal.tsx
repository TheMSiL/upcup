import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { modalContentState, modalOpenState, modalTypeState } from 'selectors';
import { useTranslation } from 'react-i18next';

import {
	CloseModal,
	DrinkItemModalDescription,
	ModalWrapper,
	Overlay,
} from './styled';
import { Container, Grid } from 'components/styled';
import {
	DrinkItemInfoSizes,
	DrinkItemInfoTitle,
} from 'pages/Home/components/DrinksMenu/styled';

import { closeModal } from 'slices/modal';
import { handleStopPropagation } from 'services/helpers';
import CloseModalSvg from 'assets/svg/CloseModalSvg';
import useMediaQuery from 'services/hooks/useMediaQuery';

const Modal: React.FC = () => {
	const dispatch = useDispatch();
	const isOpen = useSelector(modalOpenState);
	const content = useSelector(modalContentState);
	const type = useSelector(modalTypeState);
	const isTablet = useMediaQuery('(max-width: 800px)');
	const { t } = useTranslation();

	const handleCloseModal = () => {
		dispatch(closeModal());
	};

	useEffect(() => {
		if (isOpen) {
			document.body.style.overflow = 'hidden';
		}
		return () => {
			document.body.style.overflow = 'unset';
		};
	}, [isOpen]);

	if (!isOpen || !content) return null;

	if (!isOpen || !content) return null;

	let modalContent = null;
	switch (type) {
		case 'drinks':
			modalContent = (
				<Grid justifyItems='center'>
					<img src={content.image} alt={content.title} />
					<DrinkItemInfoTitle>{t(content.title)}</DrinkItemInfoTitle>
					<DrinkItemModalDescription>
						{t(content.description)}
					</DrinkItemModalDescription>
					<DrinkItemInfoSizes>{content.sizes.join(', ')} мл</DrinkItemInfoSizes>
					<p>
						{' '}
						{t('pages.home.from')} {content.price} {''}
						{t('pages.home.shekels')}
					</p>
				</Grid>
			);
			break;
		case 'warning':
			modalContent = <p>{content.message}</p>;
			break;
		default:
			modalContent = <p>{content?.description ?? 'Нет контента'}</p>;
	}

	return (
		<Overlay onClick={handleCloseModal} align={isTablet ? 'start' : 'center'}>
			<Container>
				<ModalWrapper onClick={handleStopPropagation}>
					<CloseModal onClick={handleCloseModal}>
						<CloseModalSvg />
					</CloseModal>
					{modalContent}
				</ModalWrapper>
			</Container>
		</Overlay>
	);
};

export default Modal;
