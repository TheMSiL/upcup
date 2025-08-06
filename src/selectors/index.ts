import { RootState } from "store";

export const modalOpenState = (state: RootState) => state.modal.isOpen;
export const modalContentState = (state: RootState) => state.modal.content;
export const modalTypeState = (state: RootState) => state.modal.type;

export const getLanguageSelector = (state: RootState) => state.language;
