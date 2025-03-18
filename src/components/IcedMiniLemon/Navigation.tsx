import * as React from 'react';
import * as ReactRouter from 'react-router-dom';
import { observer } from 'mobx-react';

import AuthenticationStore from '@/stores/authentication';
import ProfileStore from '@/stores/profile';

export default observer(function Navigation() {
	const navigator = ReactRouter.useNavigate();
	const [scrollDistance, setScrollDistance] = React.useState(0);
	const [navigationLogoUrl, setNavigationLogoUrl] = React.useState('');

	const handleScroll = () => {
		const scrollTop = document.documentElement.scrollTop;
		setScrollDistance(scrollTop);
	};

	const handleResize = () => {
		if (window.innerWidth > 800) {
			setNavigationLogoUrl('./assets/images/icedminilemon-logo-with-text-and-url.svg');
		} else {
			setNavigationLogoUrl('./assets/images/icedminilemon-logo-with-text.svg');
		}
	};

	React.useEffect(() => {
		window.addEventListener('scroll', handleScroll);
		window.addEventListener('resize', handleResize);

		handleResize();

		return () => {
			window.removeEventListener('scroll', handleScroll);
			window.removeEventListener('resize', handleResize);
		};
	}, []);

	const navigationBarStyle = scrollDistance === 0 ? {} : { backgroundColor: 'rgba(255, 255, 255, .75)' };

	const [navigationRightComponent, setNavigationRightComponent] = React.useState(<></>);

	React.useEffect(() => {
		setNavigationRightComponent(
			ProfileStore.userId ? (
				<ul>
					{/* <li className="menu-button search"><i className="imlui-iconfont-search" /></li> */}
					{/* <li className="menu-button message"><i className="imlui-iconfont-envelope" /></li> */}
					<li className="menu-button console" onClick={() => { navigator('/console') }}><i className="imlui-iconfont-joystick" /></li>
					<li onClick={() => { ProfileStore.updateIsProfileDialogueOpen(true) }}><img src={ProfileStore.avatar} /></li>
					{/* <li className="menu-button setting"><i className="imlui-iconfont-gear" /></li> */}
					<li className="menu-button menu-toggle"><i className="imlui-iconfont-list" /></li>
				</ul>
			) : (
				<ul>
					<li className="menu-button authentication" onClick={() => { AuthenticationStore.updateIsAuthenticationDialogueOpen(true) }}><i className="imlui-iconfont-person-circle" /></li>
					<li className="menu-button menu-toggle"><i className="imlui-iconfont-list" /></li>
				</ul>
			)
		);

		return () => {

		}
	}, [ProfileStore.userId, ProfileStore.avatar]);

	return (
		<nav className="navigation">
			<div className="menu">
				<div className="background" style={navigationBarStyle}></div>
				<div className="container">
					<div className="section-left">
						<a href=""><img src={navigationLogoUrl} /></a>
					</div>
					<div className="section-middle">
						<ul>
							<li onClick={() => { navigator('/roadsidestall') }}>凍檸茶路边摊</li>
							<li onClick={() => { navigator('/mmydockyard') }}>眯眯眼造船厂</li>
							<li onClick={() => { navigator('/catcare') }}>流浪喵喵照护所</li>
						</ul>
					</div>
					<div className="section-right">
						{navigationRightComponent}
					</div>
				</div>
			</div>
			<div className="notice">
				<div className="background" style={navigationBarStyle}></div>
				<div className="container">
					<div className="label">
						告示板
					</div>
					<div className="content">
						<span>凍小檸目前正在施工阶段，大部分内容可能缺少实际逻辑，掌柜正在加班加点冲进度，敬请期待！</span>
					</div>
				</div>
			</div>
		</nav>
	);
});