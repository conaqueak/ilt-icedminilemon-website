import * as React from 'react';
import { observer } from 'mobx-react';

import * as IMLUI from '@/components/IcedMiniLemonUI/index';
import AuthenticationStore from '@/stores/authentication';
import ProfileStore from '@/stores/profile';

import useIntersectionObserver from '@/hooks/useIntersectionObserver';
import scrollToTop from '@/utils/scrollToTop';

export default observer(function Home() {
	const elementsRef = useIntersectionObserver();

	React.useEffect(() => {
		document.title = `🍋 凍小檸 · 一间迷你赛博茶屋`;
	}, []);

	scrollToTop();

	return (
		<div className="home">
			<header className="header">
				<div className="background">
					<div className="circle-yellow"></div>
					<div className="circle-blue"></div>
					<div className="circle-green"></div>
				</div>
				<div className="container in-view-enter-effect-object wait-to-enter" ref={el => elementsRef.current[elementsRef.current.length] = el}>
					<img src="./assets/images/icedminilemon-logo-background.svg" />
					<h1>欢迎光临凍小檸</h1>
					<h2>晚上好，旅行者，今晚想喝点什么呢？<br />夜深人静了，随意找个位置休息休息吧，或者你也可以在屋里到处转转。</h2>
				</div>
			</header>
			<div className="feature">
				<div className="container">
					<div className="card">
						<img src="./assets/images/mmydockyard-advertise-banner.png" />
					</div>
					<div className="card">
						<img src="./assets/images/feature-banner-placeholder.png" />
					</div>
					<div className="card">
						<img src="./assets/images/feature-banner-placeholder.png" />
					</div>
				</div>
			</div>
			{!ProfileStore.userId &&
				<div className="welcome">
					<div className="container in-view-enter-effect-object wait-to-enter" ref={el => elementsRef.current[elementsRef.current.length] = el}>
						<div className="section-left">
							<h1 className="title">
								加入茶语荟 🥳
							</h1>
							<div className="content">
								<p>免费成为茶语荟会员，尊享凍小檸特供服务</p>
								<p>仅需填写资料并通过接收电子邮箱邮件认证</p>
							</div>
							<IMLUI.Button.default label='立即注册' handler={() => { AuthenticationStore.updateAuthenticationModeAndPhase('register', 1); AuthenticationStore.updateIsAuthenticationDialogueOpen(true) }} size='medium' />
						</div>
						<div className="section-right">
							<h1 className="title">
								🤗 欢迎回来
							</h1>
							<div className="content">
								<p>已是茶语荟会员？即刻认证会员身份</p>
								<p>凍小檸随时欢迎你回来坐坐</p>
							</div>
							<IMLUI.Button.default label='立即登录' handler={() => { AuthenticationStore.updateAuthenticationModeAndPhase('login', 1); AuthenticationStore.updateIsAuthenticationDialogueOpen(true) }} size='medium' />
						</div>
					</div>
				</div>
			}
			<div className="about-iml">
				<div className="container in-view-enter-effect-object wait-to-enter" ref={el => elementsRef.current[elementsRef.current.length] = el}>
					<h1>关于凍小檸</h1>
					<p>凍小檸创立之初仅仅只是一处作为掌柜个人的生涯介绍和作品展示的地方，并且可以给路过的旅行者提供一个躲风避雨和品茶休息之处</p>
					<p>后来逐渐认识了一些好友，朋友们对掌柜的作品感兴趣，因此便渐渐地融入了一些便利的服务</p>
					<div className="frame">
						<img src="./assets/images/iml-introduction.png" />
					</div>
				</div>
			</div>
			<div className="about-author">
				<div className="container">
					<div className="title in-view-enter-effect-object wait-to-enter" ref={el => elementsRef.current[elementsRef.current.length] = el}>
						<h1>关于掌柜</h1>
					</div>
					<div className="left-style-section in-view-enter-effect-object wait-to-enter" ref={el => elementsRef.current[elementsRef.current.length] = el}>
						<div className="frame">
							<img src="./assets/images/introduction-image-1.png" />
						</div>
						<div className="text">
							<h1>闲时好作</h1>
							<p>平时清闲的时候，喜欢细心观察周围的事物，希望通过字里行间的代码给各位客官提供便利，偏好清新脱俗的设计风格，项目从头到尾所有工作都由掌柜一人策划和实行。</p>
							<p>掌柜的拿手好戏包括但不限于<a href="https://nodejs.org/" className="imlui-link" target="_blank">Node.js</a>、<a href="https://react.dev/" className="imlui-link" target="_blank">React.js</a>、<a href="https://vitejs.net/" className="imlui-link" target="_blank">Vite.js</a>、<a href="https://mobx.js.org/" className="imlui-link" target="_blank">MobX</a>、<a href="https://typescriptlang.org/" className="imlui-link" target="_blank">Typescript</a>、<a href="https://sass-lang.com/" className="imlui-link" target="_blank">Sass</a>，同时偶尔也会限时特供QQ机器人的全天24小时贴身服务、<a href="https://ff.web.sdo.com/" className="imlui-link" target="_blank">《最终幻想14》</a>第三方实用应用程序、以及一些零碎的小食（小工具.jpg）。</p>
						</div>
					</div>
					<div className="right-style-section in-view-enter-effect-object wait-to-enter" ref={el => elementsRef.current[elementsRef.current.length] = el}>
						<div className="text">
							<h1>忙里偷闲</h1>
							<p>客人成批成批地来，压力静静悄悄地来，偶尔也会躲到沏茶室里打打电玩。目前最爱的游戏是<a href="https://ff.web.sdo.com/" className="imlui-link" target="_blank">《最终幻想14》</a>和<a href="https://overwatch.blizzard.com/en-us/" className="imlui-link" target="_blank">《守望先锋》</a>，以前还会打打<a href="https://www.ea.com/games/apex-legends" className="imlui-link" target="_blank">《APEX英雄》</a>。在“OW”中，主打已经被版本唾弃的卡西迪（就算天王老子来了他也叫麦克雷）。在“狒狒”里，人在猫区柔风海湾，角色名是凍檸茶，欢迎来找我玩！</p>
							<p>享受足不出户就可以结识志同道合好友的感觉，与其说是在游戏，倒不如说更爱的是社交，单机游戏总是与我无缘。</p>
						</div>
						<div className="frame">
							<img src="./assets/images/introduction-image-2.png" />
						</div>
					</div>
					<div className="bilibili-section in-view-enter-effect-object wait-to-enter" ref={el => elementsRef.current[elementsRef.current.length] = el}>
						<div className="title">
							<h1>随手一作</h1>
							<p>掌柜有时也会心血来潮随心所欲剪剪视频发发专栏，只不过在这一领域的技术就非常有限了</p>
						</div>
						<ul>
							<li>
								<div className="frame"><img src="./assets/images/video-cover.png" /></div>
								<h1>【守望先锋】宇宙危机（传奇难度）沉浸式无叛徒四人通关流程</h1>
							</li>
							<li>
								<div className="frame"><img src="./assets/images/video-cover.png" /></div>
								<h1>【守望先锋】宇宙危机（传奇难度）沉浸式无叛徒四人通关流程</h1>
							</li>
							<li>
								<div className="frame"><img src="./assets/images/video-cover.png" /></div>
								<h1>【守望先锋】宇宙危机（传奇难度）沉浸式无叛徒四人通关流程</h1>
							</li>
							<li>
								<div className="frame"><img src="./assets/images/video-cover.png" /></div>
								<h1>【守望先锋】宇宙危机（传奇难度）沉浸式无叛徒四人通关流程</h1>
							</li>
							<li>
								<div className="frame"><img src="./assets/images/article-cover.png" /></div>
								<h1>【守望先锋快讯】竞技比赛的组队段位限制计划将在第10赛季移除</h1>
							</li>
							<li>
								<div className="frame"><img src="./assets/images/article-cover.png" /></div>
								<h1>【守望先锋快讯】竞技比赛的组队段位限制计划将在第10赛季移除</h1>
							</li>
							<li>
								<div className="frame"><img src="./assets/images/article-cover.png" /></div>
								<h1>【守望先锋快讯】竞技比赛的组队段位限制计划将在第10赛季移除</h1>
							</li>
							<li>
								<div className="frame"><img src="./assets/images/article-cover.png" /></div>
								<h1>【守望先锋快讯】竞技比赛的组队段位限制计划将在第10赛季移除</h1>
							</li>
						</ul>
					</div>
				</div>
			</div>
			<div className="love">
				<div className="container in-view-enter-effect-object wait-to-enter" ref={el => elementsRef.current[elementsRef.current.length] = el}>
					<h1>♥️</h1>
					<div className="text">
						<h2>凍小檸所提供的所有服务均为用爱发电，没有利润，所有的投入更不会回本，只希望为每一位有缘人带来舒适体验。</h2>
						<h3>感兴趣吗？你也可以为爱发电，选择加入凍小檸或是为凍小檸提供支持。</h3>
					</div>
				</div>
			</div>
			<div className="sponsorship">
				<div className="container in-view-enter-effect-object wait-to-enter" ref={el => elementsRef.current[elementsRef.current.length] = el}>
					<div className="title">
						<h1>体验如何</h1>
						<p>感兴趣且有能力的话，也欢迎你来为爱发电，不过请一定量力而行</p>
					</div>
					<div className="content">
						<div className="qrcode">
							<img src="./assets/images/qrcode-afdian.png" />
							<h1>爱发电</h1>
						</div>
						<ul>
							<li>
								<a href="https://afdian.net/a/icedminilemon" target="_blank">
									<div className="icon">
										<h1>1</h1>
										<img src="./assets/images/aifadian.svg" />
									</div>
									<div className="description">
										<h1>请掌柜喝杯冰镇冻柠茶</h1>
										<h2>RMB ￥ 10.00</h2>
									</div>
								</a>
							</li>
							<li>
								<a href="https://afdian.net/a/icedminilemon" target="_blank">
									<div className="icon">
										<h1>2</h1>
										<img src="./assets/images/aifadian.svg" />
									</div>
									<div className="description">
										<h1>请掌柜吃碗炒蛋叉烧饭</h1>
										<h2>RMB ￥ 20.00</h2>
									</div>
								</a>
							</li>
							<li>
								<a href="https://afdian.net/a/icedminilemon" target="_blank">
									<div className="icon">
										<h1>3</h1>
										<img src="./assets/images/aifadian.svg" />
									</div>
									<div className="description">
										<h1>请掌柜吃顿热气腾腾的火锅</h1>
										<h2>RMB ￥ 50.00</h2>
									</div>
								</a>
							</li>
							<li>
								<a href="https://afdian.net/a/icedminilemon" target="_blank">
									<div className="icon">
										<h1>4</h1>
										<img src="./assets/images/aifadian.svg" />
									</div>
									<div className="description">
										<h1>请掌柜玩一个月狒狒食柿</h1>
										<h2>RMB ￥ 88.00</h2>
									</div>
								</a>
							</li>
							<li>
								<a href="https://afdian.net/a/icedminilemon" target="_blank">
									<div className="icon">
										<h1>5</h1>
										<img src="./assets/images/aifadian.svg" />
									</div>
									<div className="description">
										<h1>为凍小檸服务器续命一个月</h1>
										<h2>RMB ￥ 100.00</h2>
									</div>
								</a>
							</li>
						</ul>
					</div>
				</div>
			</div>
		</div>
	);
});