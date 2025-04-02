import { useNavigate } from 'react-router-dom';
import { observer } from 'mobx-react';

import * as IMLUI from '@/components/IcedMiniLemonUI/index';

import config from '@/../config.json';
import devConfig from '@/../developmentConfig.json';
import proConfig from '@/../productionConfig.json';

let envConfig: any;

if (config.ENVIRONMENT === 'DEVELOPMENT') {
	envConfig = devConfig;
} else {
	envConfig = proConfig;
}

export default observer(function Sidebar() {
	const navigate = useNavigate();

	return (
		<aside className="sidebar">
			<div className="brand-logo">
				<img src={`${envConfig.CLIENT_HOST}/assets/images/icedminilemon-logo-with-text.svg`} />
			</div>
			<IMLUI.Divider.default length='80%' />
			<div className="profile">
				<img src={`${envConfig.CLIENT_HOST}/assets/images/icon.png`} />
				<div>
					<h1>凍檸茶</h1>
					<h2>凍小檸客户服务</h2>
				</div>
			</div>
			<IMLUI.Divider.default length='80%' />
			<div className="menu">
				<div className="top-section">
					<div className="menu-item">
						<div className="menu-item-tag" onClick={() => { navigate('/console') }}>
							<i className="imlui-iconfont-pc-display" />
							<h1>概览</h1>
						</div>
						<div className="menu-item-sub-list">
							<div className="container">
								<div></div>
								<div></div>
							</div>
						</div>
					</div>
					<div className="menu-item">
						<div className="menu-item-tag" onClick={() => { navigate('/console/user') }}>
							<i className="imlui-iconfont-person-bounding-box" />
							<h1>用户</h1>
						</div>
						<div className="menu-item-sub-list">
							<div className="container">
								{/* <div>用户管理</div>
                                <div>权限管理</div>
                                <div>角色管理</div> */}
							</div>
						</div>
					</div>
				</div>
				<div className="bottom-section">

				</div>
			</div>
			<IMLUI.Divider.default length='80%' />
			<div className="copyright">
				<p>© 2024 凍小檸 版权所有</p>
				<p>由 凍檸茶全糖少冰走檸檬 呈现</p>
			</div>
		</aside>
	);
});