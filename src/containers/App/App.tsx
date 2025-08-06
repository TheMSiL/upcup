import React from 'react';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';
import { PersistGate } from 'redux-persist/integration/react';

import 'i18n/config';

import { persistor, store } from 'store';
import router from 'router';
import LocalizationProvider from 'components/Providers/LocalizationProvider';

const App: React.FC = () => {
	return (
		<Provider store={store}>
			<PersistGate loading={null} persistor={persistor}>
				<LocalizationProvider>
					<RouterProvider router={router} />
				</LocalizationProvider>
			</PersistGate>
		</Provider>
	);
};

export default App;
