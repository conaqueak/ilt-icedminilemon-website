import { observer } from 'mobx-react';

export default observer(function Footer() {
	return (
		<footer className="footer">
			<div className="container">
				<div className="menu">
					<div className="menu-section">
						<img className="logo" src="./assets/images/icedminilemon-logo-with-text.svg" />
					</div>
					<div className="menu-section">
						<h1>小檸服务</h1>
						<ul>
							<li><a href="">凍檸茶路边摊</a></li>
							<li><a href="">眯眯眼造船厂</a></li>
							<li><a href="">流浪猫猫照护所</a></li>
						</ul>
					</div>
					<div className="menu-section">
						<h1>用户支持</h1>
						<ul>
							<li><a href="">使用教程</a></li>
							<li><a href="">常见问答</a></li>
							<li><a href="">合伙合作</a></li>
							<li><a href="">提交工单</a></li>
							<li><a href="">服务条款</a></li>
							<li><a href="">免责声明</a></li>
						</ul>
					</div>
					<div className="menu-section">
						<h1>友情指路</h1>
						<ul>
							<li><a href="https://ff.web.sdo.com/" target="_blank">《最终幻想14》国服官网</a></li>
							<li><a href="https://na.finalfantasyxiv.com/lodestone/" target="_blank">《最终幻想14》国际服官网</a></li>
							<li><a href="https://ff14risingstones.web.sdo.com/pc/index.html#/post" target="_blank">《最终幻想14》石之家</a></li>
							<li><a href="https://actff1.web.sdo.com/20200908JingCai/index.html#/index" target="_blank">《最终幻想14》竞猜中心</a></li>
							<li><a href="https://ff14.huijiwiki.com/wiki/" target="_blank">《最终幻想14》灰机维基</a></li>
							<li><a href="https://overwatch.blizzard.com/en-us/" target="_blank">《守望先锋》官网</a></li>
							<li><a href="https://www.ea.com/games/apex-legends" target="_blank">《APEX英雄》官网</a></li>
						</ul>
					</div>
					<div className="menu-section">
						<h1>联络掌柜</h1>
						<div className="section-qrcode">
							<img src="./assets/images/qrcode-qq.png" />
							<img src="./assets/images/qrcode-bilibili.png" />
							<img src="./assets/images/qrcode-github.png" />
						</div>
						<div className="section-icon">
							<ul>
								<li><a href="" target="_blank"><i className="imlui-iconfont-qq" /></a></li>
								<li><a href="" target="_blank"><i className="imlui-iconfont-bilibili" /></a></li>
								<li><a href="" target="_blank"><i className="imlui-iconfont-weibo" /></a></li>
								<li><a href="" target="_blank"><i className="imlui-iconfont-x" /></a></li>
								<li><a href="" target="_blank"><i className="imlui-iconfont-discord" /></a></li>
								<li><a href="" target="_blank"><i className="imlui-iconfont-email" /></a></li>
							</ul>
						</div>
						<p>凍小檸QQ群：1234 5678 90</p>
					</div>
				</div>
				<div className="horizontal-divider"></div>
				<div className="copyright">
					<p>© 2024 凍小檸 版权所有</p>
					<p>由 凍檸茶全糖少冰走檸檬 设计、绘制、编程并提供服务</p>
				</div>
			</div>
		</footer>
	);
});