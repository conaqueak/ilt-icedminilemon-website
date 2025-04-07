import * as React from 'react';
import { observer } from 'mobx-react';
import axios from 'axios';

import * as IMLUI from '@/components/IcedMiniLemonUI/index';
import * as encryption from '@/utils/encryption';

interface Props {
	userId: string;
	userEmail: string;
	userAvatar: string;
	userNickname: string;
	userFroze: boolean;
	userBan: boolean;
	closeHandler: () => void;
	onUpdateSuccess: () => void;
}

const UpdateUserDialog: React.FC<Props> = observer(({ userId, userEmail, userAvatar, userNickname, userFroze, userBan, closeHandler, onUpdateSuccess }) => {
	const [email, setEmail] = React.useState<string>('');
	const [password, setPassword] = React.useState<string>('');
	const [avatar, setAvatar] = React.useState<string>('');
	const [nickname, setNickname] = React.useState<string>('');
	const [isUserFroze, setIsUserFroze] = React.useState<boolean>(false);
	const [isUserBan, setIsUserBan] = React.useState<boolean>(false);

	React.useEffect(() => {
		setEmail(userEmail);
		setAvatar(userAvatar);
		setNickname(userNickname);
		setIsUserFroze(userFroze);
		setIsUserBan(userBan);
	}, []);

	const handleAvatarUpload = async (files: File[]) => {
		if (files.length !== 1) return;

		const reader = new FileReader();
		reader.onload = async (e: any) => {
			const fileBuffer = e.target.result;
			setAvatar(fileBuffer);
		};
		reader.readAsDataURL(files[0]); // 使用 readAsDataURL 以便在后端解析为二进制
	}

	const handleUpdateUser = async () => {
		if (
			!email ||
			!nickname
		) {
			return console.error('有留空的必填栏位。');
		}

		let data = { id: userId };

		if (email !== userEmail) {
			Object.assign(data, {
				email: email
			});
		}

		if (password.length > 0) {
			Object.assign(data, {
				password: password
			});
		}

		if (avatar !== userAvatar) {
			Object.assign(data, {
				avatar: avatar
			});
		}

		if (nickname !== userNickname) {
			Object.assign(data, {
				nickname: nickname
			});
		}

		if (isUserFroze !== userFroze) {
			Object.assign(data, {
				froze: isUserFroze
			});
		}

		if (isUserBan !== userBan) {
			Object.assign(data, {
				ban: isUserBan
			});
		}

		const encryptedData = await encryption.encrypt(JSON.stringify(data));

		const axiosInstance = axios.create({
			timeout: 10000
		});

		await axiosInstance.post('http://localhost:4000/api/user/update-user', encryptedData)
			.then(() => {
				onUpdateSuccess();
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
			<div className="container-update-user">
				<div className="header">
					<div className="title">
						<h1>更改用户信息</h1>
					</div>
				</div>
				<div className="body">
					<div className="icon">
						<img src="/assets/images/file-text-dynamic-premium.png" />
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
						<div className="section password">
							<div className="label">密码</div>
							<div className="required"></div>
							<div className="input">
								<IMLUI.Input.default value={password} valueBindFn={setPassword} />
								<div className="hint">如果不作变更，请留空此栏。</div>
							</div>
						</div>
						<div className="section avatar">
							<div className="label">头像</div>
							<div className="required"></div>
							<div className="input">
								<IMLUI.Upload.default componentWidth='150px' dropAreaHeight='150px' fileMaxAmount={1} compressImageOverSize={true} replaceOldFile={true} cropToSquareShape={true} onUpload={handleAvatarUpload} />
								<div className="current-avatar">
									<img src={avatar} />
									<h1>当前头像</h1>
								</div>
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
						<IMLUI.Button.default label='提交' handler={handleUpdateUser} />
					</div>
				</div>
			</div>
		</div>
	);
});

export default UpdateUserDialog;