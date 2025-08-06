import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { LANGUAGE_LIST } from 'constant/language';

const languageSlice = createSlice({
	name: 'language',
	initialState: LANGUAGE_LIST.RU,
	reducers: {
		setLanguage(_, action: PayloadAction<LANGUAGE_LIST>) {
			return action.payload;
		},
	},
});

export const { setLanguage } = languageSlice.actions;
export default languageSlice.reducer;
