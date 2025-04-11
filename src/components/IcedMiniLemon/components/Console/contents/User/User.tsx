import * as React from 'react';
import { observer } from 'mobx-react';
import axios from 'axios';

import * as IMLUI from '@/components/IcedMiniLemonUI/index';
import UserStore from '@/stores/icedminilemon/console/user';
import * as encryption from '@/utils/encryption';
import * as dateFormatter from '@/utils/dateFormatter';
import * as imageCodeConverter from '@/utils/imageCodeConverter';

import CreateUserDialog from './CreateUserDialog';
import UpdateUserDialog from './UpdateUserDialog';
import CheckUserDialog from './CheckUserDialog';

import config from '@/../config.json';
import devConfig from '@/../developmentConfig.json';
import proConfig from '@/../productionConfig.json';

let envConfig: any;

if (config.ENVIRONMENT === 'DEVELOPMENT') {
	envConfig = devConfig;
} else {
	envConfig = proConfig;
}

import refreshUserListWorkerConstructor from '@/webworkers/IcedMiniLemon/components/Console/contents/User/refreshUserList.worker.ts?worker';

export default observer(function User() {
	const [tableData, setTableData] = React.useState<IMLUI.Table.TableData[]>([]);

	const [dialogContentNode, setDialogContentNode] = React.useState<React.ReactNode>(<></>);
	const [isUpdateUseDialogOpen, setIsUpdateUseDialogOpen] = React.useState<boolean>(false);
	const [isCheckUseDialogOpen, setIsCheckUseDialogOpen] = React.useState<boolean>(false);
	const [isTableLoading, setIsTableLoading] = React.useState<boolean>(false);

	const refreshUserListWorkerRef = React.useRef<Worker | null>(null);

	const tableColumn: IMLUI.Table.TableColumn[] = [
		{
			title: '电子邮箱',
			dataIndex: 'email',
			key: 'email',
			width: 200,
			fix: 'left'
		},
		{
			title: '名称',
			dataIndex: 'nickname',
			key: 'nickname',
			width: 100,
			fix: 'left'
		},
		{
			title: '用户识别符',
			dataIndex: 'userId',
			key: 'userId',
			width: 200
		},
		{
			title: '头像',
			dataIndex: 'icon',
			key: 'icon',
			width: 80
		},
		{
			title: '冻结状态',
			dataIndex: 'froze',
			key: 'froze',
			width: 100
		},
		{
			title: '封禁状态',
			dataIndex: 'ban',
			key: 'ban',
			width: 100
		},
		{
			title: '最后登录时间',
			dataIndex: 'lastLogin',
			key: 'lastLogin',
			width: 150
		},
		{
			title: '注册时间',
			dataIndex: 'register',
			key: 'register',
			width: 150,
		},
		{
			title: '操作',
			dataIndex: 'action',
			key: 'action',
			width: 230,
			fix: 'right'
		}
	];

	React.useEffect(() => {
		document.title = `🍋 用户管理 · 控制台 · 凍小檸`;

		handleRefresh();

		return () => {
			refreshUserListWorkerRef.current?.terminate();
			refreshUserListWorkerRef.current ? refreshUserListWorkerRef.current = null : null;
		}
	}, []);

	const handleTableRefreshSkeleton = () => {
		const newTableData: IMLUI.Table.TableData[] = [];

		for (let i = 0; i < 7; i++) {
			newTableData.push({
				key: `object-${i}`,
				userId: <IMLUI.Skeleton.default />,
				email: <IMLUI.Skeleton.default />,
				icon:
					<div key={`icon-${i}`} className="cell-icon">
						<IMLUI.Skeleton.default shape='circle' width='45px' height='45px' />
					</div>,
				nickname: <IMLUI.Skeleton.default />,
				froze: <IMLUI.Skeleton.default />,
				ban: <IMLUI.Skeleton.default />,
				lastLogin: <IMLUI.Skeleton.default />,
				register: <IMLUI.Skeleton.default />,
				action: <IMLUI.Skeleton.default />
			});
		}

		setTableData(newTableData);
		setIsTableLoading(true);
	}

	const handleFrozeUser = async (id: string, froze: boolean) => {
		const requestData = await encryption.encrypt(JSON.stringify({
			id: id,
			froze: froze
		}));

		const axiosInstance = axios.create({
			timeout: 10000
		});

		await axiosInstance.post(`${envConfig.SERVER_HOST}/api/user/update-user`, requestData)
			.then(() => {
				handleRefresh();
			})
			.catch(error => {
				console.log(error);
			});
	}

	const handleBanUser = async (id: string, ban: boolean) => {
		const requestData = await encryption.encrypt(JSON.stringify({
			id: id,
			ban: ban
		}));

		const axiosInstance = axios.create({
			timeout: 10000
		});

		await axiosInstance.post(`${envConfig.SERVER_HOST}/api/user/update-user`, requestData)
			.then(() => {
				handleRefresh();
			})
			.catch(error => {
				console.log(error);
			});
	}

	const handleDeleteUser = async (id: string) => {
		const requestData = await encryption.encrypt(JSON.stringify({
			id: id
		}));

		const axiosInstance = axios.create({
			timeout: 10000
		});

		await axiosInstance.post('http://localhost:4000/api/user/delete-user', requestData)
			.then(response => {
				handleRefresh();
			})
			.catch(error => {
				console.log(error);
			});
	}

	const handleRefresh = async () => {
		refreshUserListWorkerRef.current?.terminate();
		refreshUserListWorkerRef.current ? refreshUserListWorkerRef.current = null : null;
		handleTableRefreshSkeleton();

		try {
			const worker = new refreshUserListWorkerConstructor();
			refreshUserListWorkerRef.current = worker;

			worker.onmessage = (event: MessageEvent) => {
				const responseData = event.data;

				const newData: IMLUI.Table.TableData[] = [];
				for (let i = 0; i < responseData.userList.length; i++) {
					const currentData = responseData.userList[i];

					let avatar = '';
					if (responseData.userList[i].avatar) {
						avatar = imageCodeConverter.convertImageBinaryToBase64(responseData.userList[i].avatar.data);
					}

					const froze = currentData.froze ?
						<>
							<div key={`ban-badge-${i}`} className="status-badge fail" />
							<div key={`ban-text-${i}`}>冻结中</div>
						</> :
						<>
							<div key={`ban-badge-${i}`} className="status-badge success" />
							<div key={`ban-text-${i}`}>正常</div>
						</>
					const ban = currentData.ban ?
						<>
							<div key={`ban-badge-${i}`} className="status-badge fail" />
							<div key={`ban-text-${i}`}>封禁中</div>
						</> :
						<>
							<div key={`ban-badge-${i}`} className="status-badge success" />
							<div key={`ban-text-${i}`}>正常</div>
						</>
					const lastLoginTimestamp = currentData.last_login_timestamp ? dateFormatter.convertTimestampMSToMediumAbbrString(new Date(currentData.last_login_timestamp).valueOf()) : '没有登录记录';

					newData.push({
						key: `object-${i}`,
						userId: currentData.id,
						email: currentData.email,
						icon:
							<div key={`icon-${i}`} className="cell-icon">
								<img key={`icon-image-${i}`} src={avatar} />
							</div>,
						nickname: currentData.nickname,
						froze:
							<div key={`froze-${i}`} className="cell-with-status-badge">
								{froze}
							</div>,
						ban:
							<div key={`ban-${i}`} className="cell-with-status-badge">
								{ban}
							</div>,
						lastLogin: lastLoginTimestamp,
						register: dateFormatter.convertTimestampMSToMediumAbbrString(new Date(currentData.register_timestamp).valueOf()),
						action:
							<div key={`action-${i}`} className="cell-action">
								<div
									className="action"
									onClick={() => {
										openCheckUserDialogHandler(
											<CheckUserDialog
												userId={currentData.id}
												userEmail={currentData.email}
												userAvatar={avatar}
												userNickname={currentData.nickname}
												userFroze={currentData.froze}
												userBan={currentData.ban}
												userLastLoginTimestamp={currentData.last_login_timestamp}
												userRegisterTimestamp={currentData.register_timestamp}
												closeHandler={closeCheckUserDialogHandler}
											/>)
									}}
								>查看</div>
								<div>|</div>
								<div
									className="action"
									onClick={() => {
										openUpdateUserDialogHandler(
											<UpdateUserDialog
												userId={currentData.id}
												userEmail={currentData.email}
												userAvatar={avatar}
												userNickname={currentData.nickname}
												userFroze={currentData.froze}
												userBan={currentData.ban}
												closeHandler={closeUpdateUserDialogHandler}
												onUpdateSuccess={handleUpdateUserSuccess}
											/>)
									}}
								>更改</div>
								<div>|</div>
								<div className="action" onClick={() => { handleFrozeUser(currentData.id, !currentData.froze) }}>冻结</div>
								<div>|</div>
								<div className="action" onClick={() => { handleBanUser(currentData.id, !currentData.ban) }}>封禁</div>
								<div>|</div>
								<div className="action" onClick={() => { handleDeleteUser(currentData.id) }}>删除</div>
							</div>
					});
				}

				setTableData(newData);
				setIsTableLoading(false);

				worker.terminate();
				refreshUserListWorkerRef.current = null;
			};

			worker.postMessage(null);
		} catch (error) {
			console.error(error);
		}
	}

	const handleCreateUserSuccess = () => {
		handleRefresh();
		closeCreateUserDialogHandler();
	}

	const handleUpdateUserSuccess = () => {
		handleRefresh();
		closeUpdateUserDialogHandler();
	}

	const openCreateUserDialogHandler = () => { UserStore.setIsDialogOpen(true) }
	const closeCreateUserDialogHandler = () => { UserStore.setIsDialogOpen(false) }

	const openUpdateUserDialogHandler = (contentNode: React.ReactNode) => {
		setDialogContentNode(contentNode);
		setIsUpdateUseDialogOpen(true);
	}
	const closeUpdateUserDialogHandler = () => { setIsUpdateUseDialogOpen(false) }

	const openCheckUserDialogHandler = (contentNode: React.ReactNode) => {
		setDialogContentNode(contentNode);
		setIsCheckUseDialogOpen(true);
	}
	const closeCheckUserDialogHandler = () => { setIsCheckUseDialogOpen(false) }

	return (
		<div className="user">
			<div className="header">
				<div className="breadcrumb">
					<h1>凍小檸控制台</h1>
					<h2>/</h2>
					<h1>用户管理</h1>
				</div>
				<div className="title">
					<h1>用户管理</h1>
				</div>
			</div>
			<div className="button-section">
				<div className="section-left">
					<IMLUI.Input.default label='电子邮箱/名称' placeholder='占位符' value={''} valueBindFn={() => { }} />
					<IMLUI.Button.default label='搜索用户' handler={() => { }} size='medium' />
					<IMLUI.Button.default label='创建用户' handler={openCreateUserDialogHandler} type='outline' size='medium' />
				</div>
				<div className="section-right">
					<IMLUI.Button.default label='刷新' handler={handleRefresh} type='outline' size='medium' />
				</div>
			</div>
			<div className="table-section">
				<IMLUI.Table.default column={tableColumn} data={tableData} />
			</div>
			<div className="bottom-section">
				<div className="section-left">
					{isTableLoading ?
						<IMLUI.Skeleton.default width='145px' height='20px' />
						:
						<p>共 {tableData.length} 项符合条件的记录</p>
					}
				</div>
				<div className="section-right">

				</div>
			</div>
			<IMLUI.Dialog.default
				contentNode={<CreateUserDialog closeHandler={closeCreateUserDialogHandler} onCreateSuccess={handleCreateUserSuccess} />}
				width={'600px'}
				maxHeight={'700px'}
				isOpen={UserStore.isDialogOpen}
				manualClosable={false}
				manualCloseHandler={closeCreateUserDialogHandler}
				leaveAnimationDurationMS={300}
			/>
			<IMLUI.Dialog.default
				contentNode={dialogContentNode}
				width={'600px'}
				maxHeight={'700px'}
				isOpen={isUpdateUseDialogOpen}
				manualClosable={false}
				manualCloseHandler={closeUpdateUserDialogHandler}
				leaveAnimationDurationMS={300}
			/>
			<IMLUI.Dialog.default
				contentNode={dialogContentNode}
				width={'600px'}
				maxHeight={'700px'}
				isOpen={isCheckUseDialogOpen}
				manualClosable={false}
				manualCloseHandler={closeCheckUserDialogHandler}
				leaveAnimationDurationMS={300}
			/>
		</div>
	);
});