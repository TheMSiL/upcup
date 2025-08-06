import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface IModalState {
	isOpen: boolean;
	type: 'drinks' | 'warning' | 'default' | null;
	content: any;
}

const initialState: IModalState = {
	isOpen: false,
	type: null,
	content: null,
};

export const modalSlice = createSlice({
	name: 'modal',
	initialState,
	reducers: {
		openModal: (
			state,
			action: PayloadAction<{
				type: IModalState['type'];
				content: any;
			}>
		) => {
			state.isOpen = true;
			state.type = action.payload.type;
			state.content = action.payload.content;
		},
		closeModal: state => {
			state.isOpen = false;
			state.content = null;
			state.type = null;
		},
	},
});


export const { openModal, closeModal } = modalSlice.actions;

export default modalSlice.reducer;
