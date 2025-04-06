import * as React from 'react';
import { observer } from 'mobx-react';
import axios from 'axios';

import * as IMLUI from '@/components/IcedMiniLemonUI/index';
import * as encryption from '@/utils/encryption';

import config from '@/../config.json';
import devConfig from '@/../developmentConfig.json';
import proConfig from '@/../productionConfig.json';

let envConfig: any;

if (config.ENVIRONMENT === 'DEVELOPMENT') {
	envConfig = devConfig;
} else {
	envConfig = proConfig;
}

interface Props {
	closeHandler: () => void;
	onCreateSuccess: () => void;
}

const CreateUserDialog: React.FC<Props> = observer(({ closeHandler, onCreateSuccess }) => {
	const [email, setEmail] = React.useState<string>('');
	const [password, setPassword] = React.useState<string>('');
	const [avatar, setAvatar] = React.useState<string>('');
	const [isUserFroze, setIsUserFroze] = React.useState<boolean>(false);
	const [isUserBan, setIsUserBan] = React.useState<boolean>(false);
	const [nickname, setNickname] = React.useState<string>('');

	const handleAvatarUpload = async (files: File[]) => {
		if (files.length !== 1) return;

		const reader = new FileReader();
		reader.onload = async (e: any) => {
			const fileBuffer = e.target.result;
			setAvatar(fileBuffer);
		};
		reader.readAsDataURL(files[0]); // 使用 readAsDataURL 以便在后端解析为二进制
	}

	const handleCreateUser = async () => {
		if (
			!email ||
			!password ||
			!nickname
		) {
			return console.error('有留空的必填栏位。');
		}

		const encryptedData = await encryption.encrypt(JSON.stringify({
			email: email,
			password: password,
			froze: isUserFroze,
			avatar: avatar,
			ban: isUserBan,
			nickname: nickname
		}));

		const axiosInstance = axios.create({
			timeout: 10000
		});

		await axiosInstance.post(`${envConfig.SERVER_HOST}/api/user/create-user`, encryptedData)
			.then(() => {
				onCreateSuccess();
			})
			.catch(error => {
				console.log(error);
			});
	}

	const tipTitleNode = (
		<div className="title">填写提示</div>
	);

	const tipContentNode = (
		<div className="content">标注有<i className="imlui-iconfont-asterisk" />的项目为必填栏位。</div>
	);

	return (
		<div id="iml-console-user-dialog">
			<div className="container-create-user">
				<div className="header">
					<div className="title">
						<h1>创建用户</h1>
					</div>
				</div>
				<div className="body">
					<div className="icon">
						<img src="/assets/images/file-plus-dynamic-premium.png" />
					</div>
					<div className="tip">
						<IMLUI.Tip.default title={tipTitleNode} content={tipContentNode} />
					</div>
					<div className="form">
						<div className="section">
							<div className="label">电子邮箱</div>
							<div className="required"><i className="imlui-iconfont-asterisk" /></div>
							<div className="input"><IMLUI.Input.default value={email} valueBindFn={setEmail} /></div>
						</div>
						<div className="section">
							<div className="label">密码</div>
							<div className="required"><i className="imlui-iconfont-asterisk" /></div>
							<div className="input"><IMLUI.Input.default value={password} valueBindFn={setPassword} /></div>
						</div>
						<div className="section avatar">
							<div className="label">头像</div>
							<div className="required"></div>
							<div className="input">
								<IMLUI.Upload.default componentWidth='150px' dropAreaHeight='150px' fileMaxAmount={1} compressImageOverSize={true} replaceOldFile={true} cropToSquareShape={true} onUpload={handleAvatarUpload} />
								{avatar && <div className="current-avatar">
									<img src={avatar} />
									<h1>当前头像</h1>
								</div>}
							</div>
						</div>
						<div className="section">
							<div className="label">名称</div>
							<div className="required"><i className="imlui-iconfont-asterisk" /></div>
							<div className="input"><IMLUI.Input.default value={nickname} valueBindFn={setNickname} /></div>
						</div>
						<div className="section froze">
							<div className="label">冻结状态</div>
							<div className="required"></div>
							<div className="input">
								<IMLUI.Switch.default isOn={isUserFroze} clickHandler={() => { setIsUserFroze(!isUserFroze) }} />
								<IMLUI.Tooltip.default content='开启时用户将无法登录，此状态用于临时确保用户的账号安全' enterDelayMS={150} leaveAnimationDurationMS={150}>
									<i className="imlui-iconfont-info-circle" />
								</IMLUI.Tooltip.default>
							</div>
						</div>
						<div className="section ban">
							<div className="label">封禁状态</div>
							<div className="required"></div>
							<div className="input">
								<IMLUI.Switch.default isOn={isUserBan} clickHandler={() => { setIsUserBan(!isUserBan) }} />
								<IMLUI.Tooltip.default content='开启时用户将无法登录，此状态用于禁止账号的认证与使用' enterDelayMS={150} leaveAnimationDurationMS={150}>
									<i className="imlui-iconfont-info-circle" />
								</IMLUI.Tooltip.default>
							</div>
						</div>
					</div>
				</div>
				<div className="footer">
					<div className="action">
						<IMLUI.Button.default label='取消' type='air' color='gray' handler={closeHandler} />
						<IMLUI.Button.default label='创建' handler={handleCreateUser} />
					</div>
				</div>
			</div>
		</div>
	);
});

export default CreateUserDialog;