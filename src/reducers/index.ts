import persistCombineReducers from 'redux-persist/es/persistCombineReducers';
import storage from 'redux-persist/lib/storage';
import languageReducer from 'slices/language';
import modalReducer from 'slices/modal';

const persistConfig = {
	key: 'root',
	storage,
	whitelist: ['language'],
};

const createRootReducer = persistCombineReducers(persistConfig, {
	language: languageReducer,
	modal: modalReducer,

});

export default createRootReducer;
