import { Outlet } from 'react-router-dom';
import { observer } from 'mobx-react';

import Navigation from '@/components/IcedMiniLemon/Navigation';
import Footer from '@/components/IcedMiniLemon/Footer';

export default observer(function Index() {
	return (
		<div id="icedminilemon">
			<Navigation />
			<main className="contents">
				<Outlet />
			</main>
			<Footer />
		</div>
	);
});