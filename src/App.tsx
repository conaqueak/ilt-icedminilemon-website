import {
    createBrowserRouter,
    createRoutesFromElements,
    RouterProvider,
    Route,
    Navigate
} from 'react-router-dom';
import { observer } from 'mobx-react';

// 状态管理仓库
import GlobalStore from '@/stores/global';
import AuthenticationStore from '@/stores/authentication';
import ProfileStore from '@/stores/profile';

const router = createBrowserRouter(
    createRoutesFromElements(
        <>
            <Route path="/" element={<div />}>
                <Route path="/*" element={<Navigate to="/" />} />
                <Route path="/" element={<div />} />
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
            {GlobalStore.isGlobalMaskOpen ? <div id="icedminilemon-mask" className={GlobalStore.globalMaskClassName} /> : undefined}
        </>
    );
});