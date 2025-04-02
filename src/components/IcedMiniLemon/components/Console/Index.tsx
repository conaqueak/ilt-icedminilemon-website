import { Outlet } from 'react-router-dom';
import { observer } from 'mobx-react';

import Sidebar from '@/components/IcedMiniLemon/components/Console/Sidebar/Sidebar';

export default observer(function Console() {
	return (
		<div id="icedminilemon-console">
			<Sidebar />
			<main className="contents">
				<Outlet />
			</main>
		</div>
	);
});