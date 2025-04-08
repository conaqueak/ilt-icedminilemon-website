import * as React from 'react';
import { observer } from 'mobx-react';

import * as IMLUI from '@/components/IcedMiniLemonUI/index';
import * as dateFormatter from '@/utils/dateFormatter';

interface Props {
	userId: string;
	userEmail: string;
	userAvatar: string;
	userNickname: string;
	userFroze: boolean;
	userBan: boolean;
	userLastLoginTimestamp: string;
	userRegisterTimestamp: string;
	closeHandler: () => void;
}

const CheckUserDialog: React.FC<Props> = observer(({ userId, userEmail, userAvatar, userNickname, userFroze, userBan, userLastLoginTimestamp, userRegisterTimestamp, closeHandler }) => {
	const [frozeText, setFrozeText] = React.useState<string>('未知');
	const [banText, setBanText] = React.useState<string>('未知');
	const [lastLoginTimestampText, setLastLoginTimestampTextText] = React.useState<string>('没有登录记录');
	const [registerTimestampText, setRegisterTimestampTextText] = React.useState<string>('未知');

	React.useEffect(() => {
		if (userFroze) {
			setFrozeText('冻结中');
		} else {
			setFrozeText('正常');
		}

		if (userBan) {
			setBanText('封禁中');
		} else {
			setBanText('正常');
		}

		if (userLastLoginTimestamp) {
			setLastLoginTimestampTextText(dateFormatter.convertTimestampMSToLongWordString(new Date(userLastLoginTimestamp).valueOf()));
		} else {
			setLastLoginTimestampTextText('没有登录记录');
		}

		if (userRegisterTimestamp) {
			setRegisterTimestampTextText(dateFormatter.convertTimestampMSToLongWordString(new Date(userRegisterTimestamp).valueOf()));
		} else {
			setRegisterTimestampTextText('未知');
		}
	}, []);

	return (
		<div id="iml-console-user-dialog">
			<div className="container-check-user">
				<div className="header">
					<div className="title">
						<h1>查看用户信息</h1>
					</div>
				</div>
				<div className="body">
					<div className="icon">
						<img src="/assets/images/file-text-dynamic-premium.png" />
					</div>
					<div className="information">
						<div className="section avatar">
							<div className="label">头像</div>
							<div className="content"><img src={userAvatar} /></div>
						</div>
						<div className="section">
							<div className="label">唯一标识符</div>
							<div className="content">{userId}</div>
						</div>
						<div className="section">
							<div className="label">电子邮箱</div>
							<div className="content">{userEmail}</div>
						</div>
						<div className="section">
							<div className="label">名称</div>
							<div className="content">{userNickname}</div>
						</div>
						<div className="section">
							<div className="label">冻结状态</div>
							<div className="content">{frozeText}</div>
						</div>
						<div className="section">
							<div className="label">封禁状态</div>
							<div className="content">{banText}</div>
						</div>
						<div className="section">
							<div className="label">最后登录时间</div>
							<div className="content">{lastLoginTimestampText}</div>
						</div>
						<div className="section">
							<div className="label">注册时间</div>
							<div className="content">{registerTimestampText}</div>
						</div>
					</div>
				</div>
				<div className="footer">
					<div className="action">
						<IMLUI.Button.default label='关闭' color='gray' handler={closeHandler} />
					</div>
				</div>
			</div>
		</div>
	);
});

export default CheckUserDialog;