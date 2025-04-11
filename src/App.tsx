import {
	createBrowserRouter,
	createRoutesFromElements,
	RouterProvider,
	Route,
	Navigate
} from 'react-router-dom';
import { observer } from 'mobx-react';

import * as IMLUI from '@/components/IcedMiniLemonUI/index';

// 路由组件
import IMLLayout from '@/components/IcedMiniLemon/Index';
import IMLHome from '@/components/IcedMiniLemon/contents/Home';
import IMLConsoleLayout from '@/components/IcedMiniLemon/components/Console/Index';
import IMLConsoleOverview from '@/components/IcedMiniLemon/components/Console/contents/Overview/Overview';
import IMLConsoleUser from '@/components/IcedMiniLemon/components/Console/contents/User/User';

// 常驻组件
import Notification from '@/components/Notification';
import Authentication from '@/components/Authentication';
import Profile from '@/components/Profile';

// 状态管理仓库
import GlobalStore from '@/stores/global';
import AuthenticationStore from '@/stores/authentication';
import ProfileStore from '@/stores/profile';

const router = createBrowserRouter(
	createRoutesFromElements(
		<>
			<Route path="/" element={<IMLLayout />}>
				<Route path="/*" element={<Navigate to="/" />} />
				<Route path="/" element={<IMLHome />} />
			</Route>
			<Route path="/console" element={<IMLConsoleLayout />}>
				<Route path="/console/*" element={<Navigate to="/console/" />} />
				<Route path="/console/" element={<IMLConsoleOverview />} />
				<Route path="/console/user" element={<IMLConsoleUser />} />
			</Route>
		</>
	)
);

export default observer(function App() {
	return (
		<>
			<div className="app">
				<RouterProvider router={router} />
			</div>
			<IMLUI.Dialog.default
				contentNode={<Authentication />}
				width={'1000px'}
				maxHeight={'650px'}
				isOpen={AuthenticationStore.isAuthenticationDialogueOpen}
				manualClosable={true}
				manualCloseHandler={() => { AuthenticationStore.updateIsAuthenticationDialogueOpen(false) }}
				leaveAnimationDurationMS={300}
			/>
			<IMLUI.Dialog.default
				contentNode={<Profile />}
				width={'1000px'}
				maxHeight={'650px'}
				isOpen={ProfileStore.isProfileDialogueOpen}
				manualClosable={true}
				manualCloseHandler={() => { ProfileStore.updateIsProfileDialogueOpen(false) }}
				leaveAnimationDurationMS={300}
			/>
			<Notification />
			{GlobalStore.isGlobalMaskOpen ? <div id="icedminilemon-mask" className={GlobalStore.globalMaskClassName} /> : undefined}
		</>
	);
});