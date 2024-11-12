import React from 'react';
import ReactDOM from 'react-dom/client';

import App from '@/App';
import '@/styles/index.scss';

import deviceCheck from '@/utils/deviceCheck';
import profileSync from '@/utils/profileSync';

deviceCheck();
profileSync();

const container = document.getElementById('root');
const root = ReactDOM.createRoot(container!);

if (process.env.NODE_ENV === 'development') {
	root.render(
		<React.StrictMode>
			<App />
		</React.StrictMode>
	);
} else {
	root.render(<App />);
}