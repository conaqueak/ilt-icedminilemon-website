import React from 'react';
import { observer } from 'mobx-react';
import axios from 'axios';

import * as encryption from '@/utils/encryption';
import * as imageCodeConverter from '@/utils/imageCodeConverter';
import syncProfile from '@/utils/profileSync';

import * as IMLUI from '@/components/IcedMiniLemonUI/index';
import ProfileStore from '@/stores/profile';

import localStorageKeys from '@/config/localStorageKeys.json';
import config from '@/../config.json';
import devConfig from '@/../developmentConfig.json';
import proConfig from '@/../productionConfig.json';

let envConfig: any;

if (config.ENVIRONMENT === 'DEVELOPMENT') {
	envConfig = devConfig;
} else {
	envConfig = proConfig;
}

export default observer(function Profile() {
	const [className, setClassName] = React.useState<string>('');
	const [avatarUploaded, setAvatarUploaded] = React.useState<string>('');
	const [isAvatarUploadButtonDisabled, setIsAvatarUploadButtonDisabled] = React.useState<boolean>(true);
	const [resetAvatarUploadedListFlag, setResetAvatarUploadedListFlag] = React.useState<boolean>(false);

	React.useEffect(() => {
		const classNameList = [];

		switch (ProfileStore.profileDialoguePage) {
			case 'icon': classNameList.push('--page-avatar'); break;
			case 'information': classNameList.push('--page-information'); break;
			case 'password': classNameList.push('--page-password'); break;
			case 'token': classNameList.push('--page-token'); break;
			case 'device': classNameList.push('--page-device'); break;
			case 'setting': classNameList.push('--page-setting'); break;
		}

		setClassName(classNameList.join(' '));
	}, [ProfileStore.profileDialoguePage]);

	React.useEffect(() => {
		if (avatarUploaded.length === 0) {
			setIsAvatarUploadButtonDisabled(true);
		} else {
			setIsAvatarUploadButtonDisabled(false);
		}
	}, [avatarUploaded]);

	const handleAvatarSelect = async (files: File[]) => {
		if (files.length !== 1) return;

		setAvatarUploaded(await imageCodeConverter.convertImageFileToBase64(files[0]));
	}

	const handleAvatarUpload = async () => {
		if (avatarUploaded.length === 0) return;

		const token = localStorage.getItem(localStorageKeys.user_token);
		if (token === null) return console.error('未找到用户令牌。');

		const requestData = await encryption.encrypt(JSON.stringify({
			token: token,
			avatar: avatarUploaded
		}));
		const axiosInstance = axios.create({
			timeout: 10000
		});

		await axiosInstance.post(`${envConfig.SERVER_HOST}/api/user/upload-avatar`, requestData)
			.then(() => {
				syncProfile();
				setResetAvatarUploadedListFlag(true);
				setAvatarUploaded('');
			})
			.catch(error => {
				console.error(error);
			})
	}

	const [tokenListView, setTokenListView] = React.useState([<React.Fragment key={Math.random()} />]);

	React.useEffect(() => {
		setTokenListView(ProfileStore.tokenList.map((token: any, index) => {
			const isSelected = ProfileStore.tokenListSelected.includes(index);
			const checkBoxClassName = isSelected ? 'imlui-iconfont-check-square-fill' : 'imlui-iconfont-square';

			const isCurrentToken = localStorage.getItem(localStorageKeys.user_token) === token.id;
			const currentTokenTagHTMLElement = isCurrentToken ? <div>当前令牌</div> : undefined;

			return (
				<tr key={token.id} onClick={() => { ProfileStore.toggleItemFromTokenListSelected(index) }}>
					<td><i className={checkBoxClassName} /></td>
					<td>{index + 1}</td>
					<td className="table-data-token-id">
						<div>
							<div>{token.id}</div>
							{currentTokenTagHTMLElement}
						</div>
					</td>
					<td>{new Date(token.create_timestamp).toLocaleString()}</td>
				</tr>
			)
		}));
	}, [ProfileStore.tokenList, ProfileStore.tokenListSelected]);

	const [deviceListView, setDeviceListView] = React.useState([<React.Fragment key={Math.random()} />]);

	React.useEffect(() => {
		setDeviceListView(ProfileStore.deviceList.map((device: any, index) => {
			const isSelected = ProfileStore.deviceListSelected.includes(index);
			const checkBoxClassName = isSelected ? 'imlui-iconfont-check-square-fill' : 'imlui-iconfont-square';

			const isCurrentDevice = localStorage.getItem(localStorageKeys.device_id) === device.id;
			const currentDeviceTagHTMLElement = isCurrentDevice ? <div>当前设备</div> : undefined;

			return (
				<tr key={device.id} onClick={() => { ProfileStore.toggleItemFromDeviceListSelected(index) }}>
					<td><i className={checkBoxClassName} /></td>
					<td>{index + 1}</td>
					<td className="table-data-device-id">
						<div>
							<div>{device.id}</div>
							{currentDeviceTagHTMLElement}
						</div>
					</td>
					<td>{device.type}</td>
					<td>{new Date(device.trust_timestamp).toLocaleString()}</td>
				</tr>
			)
		}));
	}, [ProfileStore.deviceList, ProfileStore.deviceListSelected]);

	return (
		<div id="iml-profile" className={className}>
			<div className="container">
				<div className="background">
					<div className="circle-orange" />
					<div className="circle-green" />
				</div>
				<div className="menu">
					<ul>
						<li
							className={ProfileStore.profileDialoguePage === 'icon' ? 'active' : ''}
							onClick={() => { ProfileStore.updateProfileDialoguePage('icon') }}
						>头像</li>
						<li
							className={ProfileStore.profileDialoguePage === 'information' ? 'active' : ''}
							onClick={() => { ProfileStore.updateProfileDialoguePage('information') }}
						>个人信息</li>
						<li
							className={ProfileStore.profileDialoguePage === 'password' ? 'active' : ''}
							onClick={() => { ProfileStore.updateProfileDialoguePage('password') }}
						>认证密码</li>
						<li
							className={ProfileStore.profileDialoguePage === 'token' ? 'active' : ''}
							onClick={() => { ProfileStore.updateProfileDialoguePage('token') }}
						>已登录令牌</li>
						<li
							className={ProfileStore.profileDialoguePage === 'device' ? 'active' : ''}
							onClick={() => { ProfileStore.updateProfileDialoguePage('device') }}
						>信任设备</li>
						<li
							className={ProfileStore.profileDialoguePage === 'setting' ? 'active' : ''}
							onClick={() => { ProfileStore.updateProfileDialoguePage('setting') }}
						>账号设置</li>
					</ul>
				</div>
				<div className="content">
					<div className="avatar">
						<div className="page-header">
							<h1>头像</h1>
							<p>以下展示了代表您形象的图像，上传头像时会将上传的图像自动压缩并裁剪图像正中心最大范围的等比区域作为待上传的头像。</p>
						</div>
						<div className="upload-area">
							<IMLUI.Upload.default
								componentWidth='350px'
								dropAreaHeight='300px'
								fileMaxAmount={1}
								compressImageOverSize={true}
								replaceOldFile={true}
								cropToSquareShape={true}
								onUpload={handleAvatarSelect}
								resetFilesFlag={resetAvatarUploadedListFlag}
								onResetResetFilesFlag={() => { setResetAvatarUploadedListFlag(false) }}
							/>
							<div className="avatar-display">
								{avatarUploaded ?
									<>
										<img className="square" src={avatarUploaded} />
										<img className="circle" src={avatarUploaded} />
									</>
									:
									<>
										<div className="preview square">
											<i className="imlui-iconfont-image" />
										</div>
										<div className="preview circle">
											<i className="imlui-iconfont-image" />
										</div>
									</>
								}
								<h1>待上传的头像</h1>
							</div>
							<div className="avatar-display">
								<img className="square" src={ProfileStore.avatar} />
								<img className="circle" src={ProfileStore.avatar} />
								<h1>使用中的头像</h1>
							</div>
						</div>
						<IMLUI.Button.default
							label='确认上传'
							handler={() => { handleAvatarUpload() }}
							size='medium'
							disabled={isAvatarUploadButtonDisabled}
						/>
					</div>
					<div className="information">
						<div className="in-development-notice">
							<h1>个人信息</h1>
							<p>该功能仍在开发当中，敬请谅解。</p>
						</div>
					</div>
					<div className="password">
						<div className="in-development-notice">
							<h1>认证密码</h1>
							<p>该功能仍在开发当中，敬请谅解。</p>
						</div>
					</div>
					<div className="token">
						<div className="page-header">
							<h1>已登录令牌</h1>
							<p>以下展示了您的凍小檸账号所持有的令牌，令牌是凍小檸识别身份的途径，您的每一次登录都会获得一个新的令牌，每一次登出都会销毁当前的令牌，如果您的凍小檸账号在多个设备上登录，您可以在此主动撤销令牌，以使其他设备上的登录失效，凍小檸客户服务建议您将不常使用或不再使用的令牌从清单中移除以确保账号的安全。</p>
						</div>
						<div className="button-section">
							<div className="button-group">
								<IMLUI.Button.default label='全选' handler={() => { ProfileStore.selectAllItemFromTokenList() }} type='air' size='medium' disabled={ProfileStore.tokenList.length === 0 || ProfileStore.tokenListSelected.length === ProfileStore.tokenList.length} />
								<IMLUI.Button.default label='无选' handler={() => { ProfileStore.clearItemFromTokenListSelected() }} type='air' size='medium' disabled={ProfileStore.tokenList.length === 0 || ProfileStore.tokenListSelected.length === 0 || ProfileStore.tokenList.length === 0} />
								<IMLUI.Button.default label='反选' handler={() => { ProfileStore.toggleAllItemFromTokenListSelected() }} type='air' size='medium' disabled={ProfileStore.tokenList.length === 0} />
							</div>
							<div className="button-group">
								<IMLUI.Button.default label='清空所有令牌' handler={() => { ProfileStore.requestRemoveAllToken() }} type='air' size='medium' color='red' disabled={ProfileStore.tokenList.length === 0} />
								<IMLUI.Button.default label='移除选中令牌' handler={() => { ProfileStore.requestRemoveSelectedToken() }} type='air' size='medium' color='red' disabled={ProfileStore.tokenListSelected.length === 0} />
							</div>
						</div>
						<div className="token-list">
							<div className="table-head">
								<table>
									<colgroup>
										<col />
										<col />
										<col />
										<col />
										<col />
									</colgroup>
									<thead>
										<tr>
											<th scope='col'></th>
											<th scope='col'>序号</th>
											<th scope='col'>令牌</th>
											<th scope='col'>登录时间</th>
											<th></th>
										</tr>
									</thead>
								</table>
							</div>
							<div className="table-body">
								<table>
									<colgroup>
										<col />
										<col />
										<col />
										<col />
									</colgroup>
									<tbody>
										{tokenListView}
									</tbody>
								</table>
							</div>
						</div>
					</div>
					<div className="device">
						<div className="page-header">
							<h1>信任设备</h1>
							<p>以下展示了您的凍小檸账号所信任（曾经登录时通过了电子邮箱验证）的设备清单，在信任设备上登录时将不会被要求进行电子邮箱验证，凍小檸客户服务建议您将不常使用或不再使用的设备从清单中移除以确保账号的安全。</p>
						</div>
						<div className="button-section">
							<div className="button-group">
								<IMLUI.Button.default label='全选' handler={() => { ProfileStore.selectAllItemFromDeviceList() }} type='air' size='medium' disabled={ProfileStore.deviceList.length === 0 || ProfileStore.deviceListSelected.length === ProfileStore.deviceList.length} />
								<IMLUI.Button.default label='无选' handler={() => { ProfileStore.clearItemFromDeviceListSelected() }} type='air' size='medium' disabled={ProfileStore.deviceList.length === 0 || ProfileStore.deviceListSelected.length === 0 || ProfileStore.deviceList.length === 0} />
								<IMLUI.Button.default label='反选' handler={() => { ProfileStore.toggleAllItemFromDeviceListSelected() }} type='air' size='medium' disabled={ProfileStore.deviceList.length === 0} />
							</div>
							<div className="button-group">
								<IMLUI.Button.default label='清空所有信任' handler={() => { ProfileStore.requestRemoveAllDevice() }} type='air' size='medium' color='red' disabled={ProfileStore.deviceList.length === 0} />
								<IMLUI.Button.default label='移除选中信任' handler={() => { ProfileStore.requestRemoveSelectedDevice() }} type='air' size='medium' color='red' disabled={ProfileStore.deviceListSelected.length === 0} />
							</div>
						</div>
						<div className="device-list">
							<div className="table-head">
								<table>
									<colgroup>
										<col />
										<col />
										<col />
										<col />
										<col />
										<col />
									</colgroup>
									<thead>
										<tr>
											<th scope='col'></th>
											<th scope='col'>序号</th>
											<th scope='col'>设备标识符</th>
											<th scope='col'>设备类型</th>
											<th scope='col'>信任时间</th>
											<th></th>
										</tr>
									</thead>
								</table>
							</div>
							<div className="table-body">
								<table>
									<colgroup>
										<col />
										<col />
										<col />
										<col />
										<col />
									</colgroup>
									<tbody>
										{deviceListView}
									</tbody>
								</table>
							</div>
						</div>
					</div>
					<div className="setting">
						<div className="in-development-notice">
							<h1>账号设置</h1>
							<p>该功能仍在开发当中，敬请谅解。</p>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
});