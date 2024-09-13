import { makeAutoObservable } from "mobx";
import axios from "axios";

import NotificationStore from '@/stores/notification';

import * as encryption from "@/utils/encryption";
import profileSync from '@/utils/profileSync';

import localStorageKeys from '@/config/localStorageKeys.json';

class Authentication {
	constructor() {
		makeAutoObservable(this, {}, { autoBind: true });
	}

	isAuthenticationDialogueOpen: boolean = false;

	updateIsAuthenticationDialogueOpen = (boolean: boolean) => {
		this.isAuthenticationDialogueOpen = boolean;
	}

	authenticationMode: string = 'login'; // 当前认证模式，login则为登录，register则为注册，reset则为重置密码。
	authenticationPhase: number = 1; // 当前认证阶段，以1为初始阶段递增，不同模式下的阶段不同。

	updateAuthenticationModeAndPhase = (mode: string, phase: number) => {
		this.authenticationMode = mode;
		this.authenticationPhase = phase;
	}

	registerEmailAddressField: string = ''; // 认证窗口中注册模式下的电子邮箱地址栏位内容。
	registerEmailAddressFieldError: boolean = false; // 认证窗口中注册模式下的电子邮箱地址栏位是否发生错误。
	registerEmailAddressFieldMessage: string = ''; // 认证窗口中注册模式下的电子邮箱地址栏位提示信息内容。

	registerPasswordField: string = ''; // 认证窗口中注册模式下的密码栏位内容。
	registerPasswordFieldShow: boolean = false; // 认证窗口中注册模式下的密码栏位是否明文显示。
	registerRepeatPasswordField: string = ''; // 认证窗口中注册模式下的再次确认密码栏位内容。
	registerRepeatPasswordFieldShow: boolean = false; // 认证窗口中注册模式下的再次确认密码栏位是否明文显示。
	registerRepeatPasswordFieldError: boolean = false; // 认证窗口中注册模式下的再次确认密码栏位是否发生错误。
	registerRepeatPasswordFieldMessage: string = ''; // 认证窗口中注册模式下的再次确认密码栏位提示信息内容。

	registerNicknameField: string = ''; // 认证窗口中注册模式下的名称栏位内容。
	registerNicknameFieldError: boolean = false; // 认证窗口中注册模式下的名称栏位是否发生错误。
	registerNicknameFieldMessage: string = ''; // 认证窗口中注册模式下的名称栏位提示信息内容。

	registerEmailVerificationField: string = ''; // 认证窗口中注册模式下的电子邮箱验证码栏位内容。
	registerEmailVerificationFieldError: boolean = false; // 认证窗口中注册模式下的电子邮箱验证码栏位是否发生错误。
	registerEmailVerificationFieldMessage: string = ''; // 认证窗口中注册模式下的电子邮箱验证码栏位提示信息内容。
	registerEmailVerificationCodeResendButtonDisabled: boolean = false; // 认证窗口中注册模式下的发送电子邮箱验证码按钮是否禁用。
	registerEmailVerificationCodeResendButtonText: string = '申请发送验证码'; // 认证窗口中注册模式下的发送电子邮箱验证码按钮文字。
	registerEmailVerificationCodeResendButtonTimer: any; // 认证窗口中注册模式下的发送电子邮箱验证码按钮可用性计时器。

	bindRegisterEmailAddressField = (event: any) => {
		this.registerEmailAddressField = event.target.value;
	}

	updateRegisterEmailAddressFieldError = (boolean: boolean) => {
		this.registerEmailAddressFieldError = boolean;
	}

	updateRegisterEmailAddressFieldMessage = (value: string) => {
		this.registerEmailAddressFieldMessage = value;
	}

	bindRegisterPasswordField = (event: any) => {
		this.registerPasswordField = event.target.value;
	}

	updateRegisterPasswordFieldShow = (value: boolean) => {
		this.registerPasswordFieldShow = value;
	}

	bindRegisterRepeatPasswordField = (event: any) => {
		this.registerRepeatPasswordField = event.target.value;
	}

	updateRegisterRepeatPasswordFieldShow = (value: boolean) => {
		this.registerRepeatPasswordFieldShow = value;
	}

	updateRegisterRepeatPasswordFieldError = (boolean: boolean) => {
		this.registerRepeatPasswordFieldError = boolean;
	}

	updateRegisterRepeatPasswordFieldMessage = (value: string) => {
		this.registerRepeatPasswordFieldMessage = value;
	}

	bindRegisterNicknameField = (event: any) => {
		this.registerNicknameField = event.target.value;
	}

	updateRegisterNicknameFieldError = (boolean: boolean) => {
		this.registerNicknameFieldError = boolean;
	}

	updateRegisterNicknameFieldMessage = (value: string) => {
		this.registerNicknameFieldMessage = value;
	}

	bindRegisterEmailVerificationField = (event: any) => {
		this.registerEmailVerificationField = event.target.value.toUpperCase();
		event.target.value = this.registerEmailVerificationField;
	}

	updateRegisterEmailVerificationFieldError = (boolean: boolean) => {
		this.registerEmailVerificationFieldError = boolean;
	}

	updateRegisterEmailVerificationFieldMessage = (value: string) => {
		this.registerEmailVerificationFieldMessage = value;
	}

	updateRegisterEmailVerificationCodeResendButtonDisabled = (boolean: boolean) => {
		this.registerEmailVerificationCodeResendButtonDisabled = boolean;
	}

	updateRegisterEmailVerificationCodeResendButtonText = (value: string) => {
		this.registerEmailVerificationCodeResendButtonText = value;
	}

	updateRegisterEmailVerificationCodeResendButtonTimer = (sendable: number, expire: number) => {
		this.registerEmailVerificationCodeResendButtonTimer = setInterval(() => {
			const timestampMs = Math.min(sendable, expire);
			const timeRemainS = Math.ceil((timestampMs - new Date().valueOf()) / 1000)

			this.updateRegisterEmailVerificationCodeResendButtonText(`${timeRemainS}秒后可再次申请发送验证码`);
			this.updateRegisterEmailVerificationCodeResendButtonDisabled(true);

			if (timeRemainS < 0) {
				this.updateRegisterEmailVerificationCodeResendButtonText('申请发送验证码');
				this.updateRegisterEmailVerificationCodeResendButtonDisabled(false);
				clearInterval(this.registerEmailVerificationCodeResendButtonTimer);
			}
		}, 1000);
	}

	resetRegister1Error = () => {
		this.registerEmailAddressFieldMessage = '';
		this.updateRegisterEmailAddressFieldError(false);
	}

	updateAuthenticationModeAndPhaseToRegister2 = async () => {
		if (this.registerEmailAddressField.length === 0) {
			this.registerEmailAddressFieldMessage = '请提供用于绑定账号的电子邮箱地址。';
			this.updateRegisterEmailAddressFieldError(true);
			return;
		} else if (this.registerEmailAddressField.length > 50) {
			this.registerEmailAddressFieldMessage = '您提供的电子邮箱地址过长。';
			this.updateRegisterEmailAddressFieldError(true);
			return;
		} else if (!/^((?!.*\.\.)[^.][a-zA-Z0-9._%+-]+[^.])@[^.]+(\.[^.]+)+$/.test(this.registerEmailAddressField)) {
			this.registerEmailAddressFieldMessage = '您提供的电子邮箱地址不符合规范。';
			this.updateRegisterEmailAddressFieldError(true);
			return;
		}

		const notificationChecking = NotificationStore.createNotification('TopCenter', '正在检查电子邮箱是否已被绑定', '_loading');

		const data = {
			email: this.registerEmailAddressField
		};
		const axiosInstance = axios.create({
			timeout: 10000
		});

		let functionInterrupter = false;

		await axiosInstance.post('http://localhost:4000/api/auth/check-email-exist', data)
			.then(response => {
				if (response.data.status === 'SUCCESS') {
					if (response.data.existence === true) {
						this.updateRegisterEmailAddressFieldMessage('您提供的电子邮箱已与其他账号绑定');
						this.updateRegisterEmailAddressFieldError(true);
						functionInterrupter = true;
					} else {
						NotificationStore.createNotification('TopCenter', '电子邮箱绑定检查通过', 'imlui-iconfont-check-circle-fill', 'green', false, 3000);
					}
				}
			})
			.catch(error => {
				console.error('Error:', error);
				if (error.code === 'ECONNABORTED') {
					NotificationStore.createNotification('TopCenter', '电子邮箱绑定检查失败', 'imlui-iconfont-check-circle-fill', 'red', false, 3000);
				} else if (error.response.data && error.response.data.status === 'ERROR') {
					this.updateRegisterEmailAddressFieldMessage(error.response.data.message);
					this.updateRegisterEmailAddressFieldError(true);
				}
				functionInterrupter = true;
			});

		NotificationStore.deleteNotification(notificationChecking.id);

		if (functionInterrupter) return;

		this.updateAuthenticationModeAndPhase('register', 2);
	}

	resetRegister2Error = () => {
		this.registerRepeatPasswordFieldMessage = '';
		this.updateRegisterRepeatPasswordFieldError(false);
	}

	updateAuthenticationModeAndPhaseToRegister3 = () => {
		if (this.registerPasswordField.length === 0) {
			this.registerRepeatPasswordFieldMessage = '请提供用于认证身份的密码。';
			this.updateRegisterRepeatPasswordFieldError(true);
			return;
		} else if (this.registerPasswordField.length < 5) {
			this.registerRepeatPasswordFieldMessage = '您提供的密码过短。';
			this.updateRegisterRepeatPasswordFieldError(true);
			return;
		} else if (this.registerPasswordField.length > 50) {
			this.registerRepeatPasswordFieldMessage = '您提供的密码过长。';
			this.updateRegisterRepeatPasswordFieldError(true);
			return;
		} else if (!/^[0-9a-zA-Z\x21-\x2F\x3A-\x40\x5B-\x60\x7B-\x7E]*$/.test(this.registerPasswordField)) {
			this.registerRepeatPasswordFieldMessage = '您提供的密码不符合规范。';
			this.updateRegisterRepeatPasswordFieldError(true);
			return;
		} else if (this.registerPasswordField !== this.registerRepeatPasswordField) {
			this.registerRepeatPasswordFieldMessage = '您提供的两次密码不一致。';
			this.updateRegisterRepeatPasswordFieldError(true);
			return;
		}

		this.updateAuthenticationModeAndPhase('register', 3);
	}

	resetRegister3Error = () => {
		this.registerNicknameFieldMessage = '';
		this.updateRegisterNicknameFieldError(false);
	}

	updateAuthenticationModeAndPhaseToRegister4 = () => {
		if (this.registerNicknameField.length === 0) {
			this.registerNicknameFieldMessage = '请提供用于称呼和显示的名称。';
			this.updateRegisterNicknameFieldError(true);
			return;
		} else if (this.registerNicknameField.length < 1) {
			this.registerNicknameFieldMessage = '您提供的名称过短。';
			this.updateRegisterNicknameFieldError(true);
			return;
		} else if (this.registerNicknameField.length > 30) {
			this.registerNicknameFieldMessage = '您提供的名称过长。';
			this.updateRegisterNicknameFieldError(true);
			return;
		}

		this.requestRegisterEmailVerificationCode();

		this.updateAuthenticationModeAndPhase('register', 4);
	}

	resetRegister4Error = () => {
		this.registerEmailVerificationFieldMessage = '';
		this.updateRegisterEmailVerificationFieldError(false);
	}

	requestRegisterEmailVerificationCode = () => {
		if (this.registerEmailVerificationCodeResendButtonDisabled) return;

		this.updateRegisterEmailVerificationCodeResendButtonDisabled(true);
		this.updateRegisterEmailVerificationCodeResendButtonText('正在申请发送验证码');

		const data = {
			email: this.registerEmailAddressField,
			nickname: this.registerNicknameField
		};

		axios.post('http://localhost:4000/api/auth/create-register-ver-code', data)
			.then(response => {
				if (response.data.status === 'SUCCESS') {
					this.updateRegisterEmailVerificationFieldMessage('');
					this.updateRegisterEmailVerificationFieldError(false);
					this.updateRegisterEmailVerificationCodeResendButtonTimer(response.data.sendable, response.data.expire);
				}
			})
			.catch(error => {
				console.error('Error:', error);
				if (error.response.data.status === 'FAIL') {
					this.updateRegisterEmailVerificationFieldMessage(error.response.data.message);
					this.updateRegisterEmailVerificationFieldError(true);
					this.updateRegisterEmailVerificationCodeResendButtonTimer(error.response.data.sendable, error.response.data.expire);
				} else if (error.response.data.status === 'ERROR') {
					this.updateRegisterEmailVerificationFieldMessage(error.response.data.message);
					this.updateRegisterEmailVerificationFieldError(true);
				}
			});
	}

	register = async () => {
		if (this.registerEmailVerificationField.length === 0) {
			this.updateRegisterEmailVerificationFieldMessage('请提供用于验证归属的电子邮箱验证码。');
			this.updateRegisterEmailVerificationFieldError(true);
			return;
		}

		const notificationSubmitting = NotificationStore.createNotification('TopCenter', '正在提交注册申请中', '_loading');

		const requestData = await encryption.encrypt(JSON.stringify({
			email: this.registerEmailAddressField,
			password: this.registerPasswordField,
			nickname: this.registerNicknameField,
			verificationCode: this.registerEmailVerificationField,
			device: localStorage.getItem(localStorageKeys.device_id)
		}));
		const axiosInstance = axios.create({
			timeout: 10000
		});

		await axiosInstance.post('http://localhost:4000/api/auth/register', requestData)
			.then(async response => {
				console.log('Response:', response.data);
				const responseData = JSON.parse(await encryption.decrypt(response.data.encryptedData, response.data.encryptedSymKey));
				console.log('Decrypted:', responseData);
				localStorage.setItem(localStorageKeys.device_id, responseData.device);
				localStorage.setItem(localStorageKeys.user_token, responseData.token);
				profileSync();
				this.updateIsAuthenticationDialogueOpen(false);
				NotificationStore.createNotification('TopCenter', '注册成功', 'imlui-iconfont-check-circle-fill', 'green', false, 3000);
			})
			.catch(error => {
				console.error('Error:', error);
				const verificationCodeErrorStatusSet = [
					'REJECT-VER_CODE_NOT_FOUND',
					'REJECT-VER_CODE_EXPIRED',
					'REJECT-VER_CODE_NOT_MATCH',
					'REJECT-VER_CODE_NO_CHANCE',
				]
				if (error.code === 'ECONNABORTED') {
					NotificationStore.createNotification('TopCenter', '注册请求超时（请检查您的网络连接）', 'imlui-iconfont-x-circle-fill', 'red', false, 3000);
				} if (error.code === 'ERR_NETWORK') {
					NotificationStore.createNotification('TopCenter', '凍小檸服务器似乎已离线', 'imlui-iconfont-x-circle-fill', 'red', false, 3000);
				} else if (
					error.response.data.status in verificationCodeErrorStatusSet ||
					error.response.data.status === 'FAIL'
				) {
					this.updateRegisterEmailVerificationFieldError(true);
					this.updateRegisterEmailVerificationFieldMessage(error.response.data.message);
					NotificationStore.createNotification('TopCenter', '注册失败', 'imlui-iconfont-x-circle-fill', 'red', false, 3000);
				}
			});

		NotificationStore.deleteNotification(notificationSubmitting.id);
	}

	loginEmailAddressField: string = ''; // 认证窗口中登录模式下的账号栏位。
	loginEmailAddressFieldError: boolean = false; // 认证窗口中登录模式下的账号栏位是否发生错误。

	loginPasswordField: string = ''; // 认证窗口中登录模式下的密码栏位。
	loginPasswordFieldShow: boolean = false;  // 认证窗口中登录模式下的密码栏位是否显示明文内容。
	loginPasswordFieldError: boolean = false; // 认证窗口中登录模式下的密码栏位是否发生错误。

	loginEmailVerificationField: string = '';
	loginEmailVerificationFieldError: boolean = false;
	loginEmailVerificationCodeResendButtonDisabled: boolean = false; // 认证窗口中登录模式下的发送电子邮箱验证码按钮是否禁用。
	loginEmailVerificationCodeResendButtonText: string = '申请发送验证码'; // 认证窗口中登录模式下的发送电子邮箱验证码按钮文字。
	loginEmailVerificationCodeResendButtonTimer: any; // 认证窗口中登录模式下的发送电子邮箱验证码按钮可用性计时器。

	loginMessage: string = '';  // 认证窗口中登录模式下的提示信息。

	bindLoginEmailAddressField = (event: any) => {
		this.loginEmailAddressField = event.target.value;
	}

	updateLoginEmailAddressFieldError = (value: boolean) => {
		this.loginEmailAddressFieldError = value;
	}

	checkLoginEmailAddressField = () => {
		// 检查是否为空
		if (this.loginEmailAddressField.length === 0) return false;

		// 检查格式是否正确
		// const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
		// if (!pattern.test(this.loginEmailAddressField)) return false;

		return true;
	}

	onChangeLoginEmailAddressField = () => {
		return this.checkLoginEmailAddressField() ? this.updateLoginEmailAddressFieldError(false) : null;
	}

	bindLoginPasswordField = (event: any) => {
		this.loginPasswordField = event.target.value;
	}

	updateLoginPasswordFieldShow = (value: boolean) => {
		this.loginPasswordFieldShow = value;
	}

	updateLoginPasswordFieldError = (value: boolean) => {
		this.loginPasswordFieldError = value;
	}

	checkLoginPasswordField = () => {
		// 检查是否为空
		if (this.loginPasswordField.length === 0) return false;

		return true;
	}

	onChangeLoginPasswordField = () => {
		return this.checkLoginPasswordField() ? this.updateLoginPasswordFieldError(false) : null;
	}

	bindLoginEmailVerificationField = (event: any) => {
		this.loginEmailVerificationField = event.target.value;
	}

	updateLoginEmailVerificationFieldError = (value: boolean) => {
		this.loginEmailVerificationFieldError = value;
	}

	updateLoginEmailVerificationCodeResendButtonDisabled = (boolean: boolean) => {
		this.loginEmailVerificationCodeResendButtonDisabled = boolean;
	}

	updateLoginEmailVerificationCodeResendButtonText = (value: string) => {
		this.loginEmailVerificationCodeResendButtonText = value;
	}

	updateLoginEmailVerificationCodeResendButtonTimer = (sendable: number, expire: number) => {
		this.loginEmailVerificationCodeResendButtonTimer = setInterval(() => {
			const timestampMs = Math.min(sendable, expire);
			const timeRemainS = Math.ceil((timestampMs - new Date().valueOf()) / 1000)

			this.updateLoginEmailVerificationCodeResendButtonText(`${timeRemainS}秒后可再次申请发送验证码`);
			this.updateLoginEmailVerificationCodeResendButtonDisabled(true);

			if (timeRemainS < 0) {
				this.updateLoginEmailVerificationCodeResendButtonText('申请发送验证码');
				this.updateLoginEmailVerificationCodeResendButtonDisabled(false);
				clearInterval(this.loginEmailVerificationCodeResendButtonTimer);
			}
		}, 1000);
	}

	updateLoginMessage = (value: string) => {
		this.loginMessage = value;
	}

	updateAuthenticationModeAndPhaseToLogin2 = () => {
		this.requestLoginEmailVerificationCode();

		this.updateAuthenticationModeAndPhase('login', 2);
	}

	resetLoginError = () => {
		this.updateLoginMessage('');
		this.updateLoginEmailAddressFieldError(false);
		this.updateLoginPasswordFieldError(false);
		this.updateLoginEmailAddressFieldError(false);
	}

	requestLoginEmailVerificationCode = async () => {
		if (this.loginEmailVerificationCodeResendButtonDisabled) return;

		this.updateLoginEmailVerificationCodeResendButtonDisabled(true);
		this.updateLoginEmailVerificationCodeResendButtonText('正在申请发送验证码');

		const requestData = await encryption.encrypt(JSON.stringify({
			email: this.loginEmailAddressField,
			password: this.loginPasswordField
		}));
		const axiosInstance = axios.create({
			timeout: 10000
		});

		await axiosInstance.post('http://localhost:4000/api/auth/create-login-ver-code', requestData)
			.then(response => {
				if (response.data.status === 'SUCCESS') {
					this.updateLoginMessage('');
					this.updateLoginEmailVerificationFieldError(false);
					this.updateLoginEmailVerificationCodeResendButtonTimer(response.data.sendable, response.data.expire);
				}
			})
			.catch(error => {
				console.error('Error:', error);
				if (error.response.data.status === 'FAIL') {
					this.updateLoginMessage(error.response.data.message);
					this.updateLoginEmailVerificationFieldError(true);
					this.updateLoginEmailVerificationCodeResendButtonTimer(error.response.data.sendable, error.response.data.expire);
				} else if (error.response.data.status === 'ERROR') {
					this.updateLoginMessage(error.response.data.message);
					this.updateLoginEmailVerificationFieldError(true);
				}
			});
	}

	// 登录检查
	login = async () => {
		// 重置提示信息
		this.resetLoginError();

		// 检查是否有留空的栏位
		if (
			this.loginEmailAddressField.length === 0 ||
			this.loginPasswordField.length === 0
		) {
			// 对留空的栏位设置错误状态
			if (this.loginEmailAddressField.length === 0) this.updateLoginEmailAddressFieldError(true);
			if (this.loginPasswordField.length === 0) this.updateLoginPasswordFieldError(true);
			// 中断函数，并更新提示信息
			this.updateLoginMessage('请完整提供登录所需的信息');
			return;
		}

		// 检查电子邮箱地址是否合规
		if (
			!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.loginEmailAddressField) ||
			this.loginEmailAddressField.length > 50
		) {
			this.updateLoginEmailAddressFieldError(true);
			this.updateLoginMessage('电子邮箱地址不合规');
			return;
		}

		// 检查认证密码是否合规
		if (
			!/^[0-9a-zA-Z\x21-\x2F\x3A-\x40\x5B-\x60\x7B-\x7E]*$/.test(this.loginPasswordField) ||
			this.loginPasswordField.length < 5 ||
			this.loginPasswordField.length > 50
		) {
			this.updateLoginPasswordFieldError(true);
			this.updateLoginMessage('认证密码不合规');
			return;
		}

		const notificationSubmitting = NotificationStore.createNotification('TopCenter', '正在提交登录申请中', '_loading');

		const requestData = await encryption.encrypt(JSON.stringify({
			email: this.loginEmailAddressField,
			password: this.loginPasswordField,
			device: localStorage.getItem(localStorageKeys.device_id),
			verificationCode: this.loginEmailVerificationField
		}));
		const axiosInstance = axios.create({
			timeout: 10000
		});

		await axiosInstance.post('http://localhost:4000/api/auth/login', requestData)
			.then(async response => {
				console.log('Response:', response.data);
				const responseData = JSON.parse(await encryption.decrypt(response.data.encryptedData, response.data.encryptedSymKey));
				console.log('Decrypted:', responseData);
				if (responseData.status === 'HOLD' && !(this.authenticationMode === 'login' && this.authenticationPhase === 2)) {
					this.updateAuthenticationModeAndPhaseToLogin2();
				} else if (responseData.status === 'SUCCESS') {
					localStorage.setItem(localStorageKeys.device_id, responseData.device);
					localStorage.setItem(localStorageKeys.user_token, responseData.token);
					profileSync();
					this.updateIsAuthenticationDialogueOpen(false);
					NotificationStore.createNotification('TopCenter', '登录成功', 'imlui-iconfont-check-circle-fill', 'green', false, 3000);
				}
			})
			.catch(error => {
				console.error('Error:', error);
				const verificationCodeErrorStatusSet = [
					'REJECT-VER_CODE_NOT_FOUND',
					'REJECT-VER_CODE_EXPIRED',
					'REJECT-VER_CODE_NOT_MATCH',
					'REJECT-VER_CODE_NO_CHANCE',
				]
				if (error.code === 'ECONNABORTED') {
					NotificationStore.createNotification('TopCenter', '登录请求超时（请检查您的网络连接）', 'imlui-iconfont-x-circle-fill', 'red', false, 3000);
				} if (error.code === 'ERR_NETWORK') {
					NotificationStore.createNotification('TopCenter', '凍小檸服务器似乎已离线', 'imlui-iconfont-x-circle-fill', 'red', false, 3000);
				} else if (error.response.data.status in verificationCodeErrorStatusSet) {
					this.updateLoginEmailVerificationFieldError(true);
					this.updateLoginMessage(error.response.data.message);
				} else if (error.response.data.status === 'FAIL') {
					this.updateLoginEmailAddressFieldError(true);
					this.updateLoginPasswordFieldError(true);
					this.updateLoginMessage(error.response.data.message);
					NotificationStore.createNotification('TopCenter', '登录失败', 'imlui-iconfont-x-circle-fill', 'red', false, 3000);
				}
			});

		NotificationStore.deleteNotification(notificationSubmitting.id);
	}

	resetEmailAddressField: string = ''; // 认证窗口中重置模式下的电子邮箱地址栏位内容。
	resetEmailAddressFieldError: boolean = false; // 认证窗口中重置模式下的电子邮箱地址栏位是否发生错误。
	resetEmailAddressFieldMessage: string = ''; // 认证窗口中重置模式下的电子邮箱地址栏位提示信息内容。

	resetPasswordField: string = ''; // 认证窗口中重置模式下的密码栏位内容。
	resetPasswordFieldShow: boolean = false; // 认证窗口中重置模式下的密码栏位是否明文显示。
	resetRepeatPasswordField: string = ''; // 认证窗口中重置模式下的再次确认密码栏位内容。
	resetRepeatPasswordFieldShow: boolean = false; // 认证窗口中重置模式下的再次确认密码栏位是否明文显示。
	resetRepeatPasswordFieldError: boolean = false; // 认证窗口中重置模式下的再次确认密码栏位是否发生错误。
	resetRepeatPasswordFieldMessage: string = ''; // 认证窗口中重置模式下的再次确认密码栏位提示信息内容。

	resetEmailVerificationField: string = ''; // 认证窗口中重置模式下的电子邮箱验证码栏位内容。
	resetEmailVerificationFieldError: boolean = false; // 认证窗口中重置模式下的电子邮箱验证码栏位是否发生错误。
	resetEmailVerificationFieldMessage: string = ''; // 认证窗口中重置模式下的电子邮箱验证码栏位提示信息内容。
	resetEmailVerificationCodeResendButtonDisabled: boolean = false; // 认证窗口中重置模式下的发送电子邮箱验证码按钮是否禁用。
	resetEmailVerificationCodeResendButtonText: string = '申请发送验证码'; // 认证窗口中重置模式下的发送电子邮箱验证码按钮文字。
	resetEmailVerificationCodeResendButtonTimer: any; // 认证窗口中重置模式下的发送电子邮箱验证码按钮可用性计时器。

	bindResetEmailAddressField = (event: any) => {
		this.resetEmailAddressField = event.target.value;
	}

	updateResetEmailAddressFieldError = (boolean: boolean) => {
		this.resetEmailAddressFieldError = boolean;
	}

	updateResetEmailAddressFieldMessage = (value: string) => {
		this.resetEmailAddressFieldMessage = value;
	}

	bindResetPasswordField = (event: any) => {
		this.resetPasswordField = event.target.value;
	}

	updateResetPasswordFieldShow = (value: boolean) => {
		this.resetPasswordFieldShow = value;
	}

	bindResetRepeatPasswordField = (event: any) => {
		this.resetRepeatPasswordField = event.target.value;
	}

	updateResetRepeatPasswordFieldShow = (value: boolean) => {
		this.resetRepeatPasswordFieldShow = value;
	}

	updateResetRepeatPasswordFieldError = (boolean: boolean) => {
		this.resetRepeatPasswordFieldError = boolean;
	}

	updateResetRepeatPasswordFieldMessage = (value: string) => {
		this.resetRepeatPasswordFieldMessage = value;
	}

	bindResetEmailVerificationField = (event: any) => {
		this.resetEmailVerificationField = event.target.value.toUpperCase();
		event.target.value = this.resetEmailVerificationField;
	}

	updateResetEmailVerificationFieldError = (boolean: boolean) => {
		this.resetEmailVerificationFieldError = boolean;
	}

	updateResetEmailVerificationFieldMessage = (value: string) => {
		this.resetEmailVerificationFieldMessage = value;
	}

	updateResetEmailVerificationCodeResendButtonDisabled = (boolean: boolean) => {
		this.resetEmailVerificationCodeResendButtonDisabled = boolean;
	}

	updateResetEmailVerificationCodeResendButtonText = (value: string) => {
		this.resetEmailVerificationCodeResendButtonText = value;
	}

	updateResetEmailVerificationCodeResendButtonTimer = (sendable: number, expire: number) => {
		this.resetEmailVerificationCodeResendButtonTimer = setInterval(() => {
			const timestampMs = Math.min(sendable, expire);
			const timeRemainS = Math.ceil((timestampMs - new Date().valueOf()) / 1000)

			this.updateResetEmailVerificationCodeResendButtonText(`${timeRemainS}秒后可再次申请发送验证码`);
			this.updateResetEmailVerificationCodeResendButtonDisabled(true);

			if (timeRemainS < 0) {
				this.updateResetEmailVerificationCodeResendButtonText('申请发送验证码');
				this.updateResetEmailVerificationCodeResendButtonDisabled(false);
				clearInterval(this.resetEmailVerificationCodeResendButtonTimer);
			}
		}, 1000);
	}

	resetReset1Error = () => {
		this.resetEmailAddressFieldMessage = '';
		this.updateResetEmailAddressFieldError(false);
	}

	updateAuthenticationModeAndPhaseToReset2 = async () => {
		if (this.resetEmailAddressField.length === 0) {
			this.resetEmailAddressFieldMessage = '请提供与您凍小檸账号绑定的电子邮箱地址。';
			this.updateResetEmailAddressFieldError(true);
			return;
		} else if (
			this.resetEmailAddressField.length > 50 ||
			!/^((?!.*\.\.)[^.][a-zA-Z0-9._%+-]+[^.])@[^.]+(\.[^.]+)+$/.test(this.resetEmailAddressField)
		) {
			this.resetEmailAddressFieldMessage = '您提供的电子邮箱地址不符合规范。';
			this.updateResetEmailAddressFieldError(true);
			return;
		}

		const notificationChecking = NotificationStore.createNotification('TopCenter', '正在检查电子邮箱是否已被绑定', '_loading');

		const data = {
			email: this.resetEmailAddressField
		};
		const axiosInstance = axios.create({
			timeout: 10000
		});

		let functionInterrupter = false;

		await axiosInstance.post('http://localhost:4000/api/auth/check-email-exist', data)
			.then(response => {
				if (response.data.status === 'SUCCESS') {
					if (response.data.existence === false) {
						this.updateResetEmailAddressFieldMessage('您提供的电子邮箱未与任何账号绑定');
						this.updateResetEmailAddressFieldError(true);
						functionInterrupter = true;
					} else {
						NotificationStore.createNotification('TopCenter', '电子邮箱绑定检查通过', 'imlui-iconfont-check-circle-fill', 'green', false, 3000);
					}
				}
			})
			.catch(error => {
				console.error('Error:', error);
				if (error.code === 'ECONNABORTED') {
					NotificationStore.createNotification('TopCenter', '电子邮箱绑定检查失败', 'imlui-iconfont-check-circle-fill', 'red', false, 3000);
				} else if (error.response.data && error.response.data.status === 'ERROR') {
					this.updateResetEmailAddressFieldMessage(error.response.data.message);
					this.updateResetEmailAddressFieldError(true);
				}
				functionInterrupter = true;
			});

		NotificationStore.deleteNotification(notificationChecking.id);

		if (functionInterrupter) return;

		this.updateAuthenticationModeAndPhase('reset', 2);
	}

	resetReset2Error = () => {
		this.resetRepeatPasswordFieldMessage = '';
		this.updateResetRepeatPasswordFieldError(false);
	}

	updateAuthenticationModeAndPhaseToReset3 = () => {
		if (this.resetPasswordField.length === 0) {
			this.resetRepeatPasswordFieldMessage = '请提供新的用于认证身份的密码。';
			this.updateResetRepeatPasswordFieldError(true);
			return;
		} else if (this.resetPasswordField.length < 5) {
			this.resetRepeatPasswordFieldMessage = '您提供的密码过短。';
			this.updateResetRepeatPasswordFieldError(true);
			return;
		} else if (this.resetPasswordField.length > 50) {
			this.resetRepeatPasswordFieldMessage = '您提供的密码过长。';
			this.updateResetRepeatPasswordFieldError(true);
			return;
		} else if (!/^[0-9a-zA-Z\x21-\x2F\x3A-\x40\x5B-\x60\x7B-\x7E]*$/.test(this.resetPasswordField)) {
			this.resetRepeatPasswordFieldMessage = '您提供的密码不符合规范。';
			this.updateResetRepeatPasswordFieldError(true);
			return;
		} else if (this.resetPasswordField !== this.resetRepeatPasswordField) {
			this.resetRepeatPasswordFieldMessage = '您提供的两次密码不一致。';
			this.updateResetRepeatPasswordFieldError(true);
			return;
		}

		this.requestResetEmailVerificationCode();

		this.updateAuthenticationModeAndPhase('reset', 3);
	}

	resetReset3Error = () => {
		this.resetEmailVerificationFieldMessage = '';
		this.updateResetEmailVerificationFieldError(false);
	}

	requestResetEmailVerificationCode = async () => {
		if (this.resetEmailVerificationCodeResendButtonDisabled) return;

		this.updateResetEmailVerificationCodeResendButtonDisabled(true);
		this.updateResetEmailVerificationCodeResendButtonText('正在申请发送验证码');

		const data = {
			email: this.resetEmailAddressField
		};

		await axios.post('http://localhost:4000/api/auth/create-reset-ver-code', data)
			.then(response => {
				if (response.data.status === 'SUCCESS') {
					this.updateResetEmailVerificationFieldMessage('');
					this.updateResetEmailVerificationFieldError(false);
					this.updateResetEmailVerificationCodeResendButtonTimer(response.data.sendable, response.data.expire);
				}
			})
			.catch(error => {
				console.error('Error:', error);
				if (error.response.data.status === 'FAIL') {
					this.updateResetEmailVerificationFieldMessage(error.response.data.message);
					this.updateResetEmailVerificationFieldError(true);
					this.updateResetEmailVerificationCodeResendButtonTimer(error.response.data.sendable, error.response.data.expire);
				} else if (error.response.data.status === 'ERROR') {
					this.updateResetEmailVerificationFieldMessage(error.response.data.message);
					this.updateResetEmailVerificationFieldError(true);
				}
			});
	}

	reset = async () => {
		if (this.resetEmailVerificationField.length === 0) {
			this.updateResetEmailVerificationFieldMessage('请提供用于验证归属的电子邮箱验证码。');
			this.updateResetEmailVerificationFieldError(true);
			return;
		}

		const notificationSubmitting = NotificationStore.createNotification('TopCenter', '正在提交重置申请中', '_loading');

		const requestData = await encryption.encrypt(JSON.stringify({
			email: this.resetEmailAddressField,
			password: this.resetPasswordField,
			verificationCode: this.resetEmailVerificationField
		}));
		const axiosInstance = axios.create({
			timeout: 10000
		});

		await axiosInstance.post('http://localhost:4000/api/auth/reset', requestData)
			.then(async response => {
				console.log('Response:', response.data);
				const responseData = JSON.parse(await encryption.decrypt(response.data.encryptedData, response.data.encryptedSymKey));
				console.log('Decrypted:', responseData);
				this.updateAuthenticationModeAndPhase('login', 1);
				NotificationStore.createNotification('TopCenter', '重置成功', 'imlui-iconfont-check-circle-fill', 'green', false, 3000);
			})
			.catch(error => {
				console.error('Error:', error);
				const verificationCodeErrorStatusSet = [
					'REJECT-VER_CODE_NOT_FOUND',
					'REJECT-VER_CODE_EXPIRED',
					'REJECT-VER_CODE_NOT_MATCH',
					'REJECT-VER_CODE_NO_CHANCE',
				]
				if (error.code === 'ECONNABORTED') {
					NotificationStore.createNotification('TopCenter', '重置请求超时（请检查您的网络连接）', 'imlui-iconfont-x-circle-fill', 'red', false, 3000);
				} if (error.code === 'ERR_NETWORK') {
					NotificationStore.createNotification('TopCenter', '凍小檸服务器似乎已离线', 'imlui-iconfont-x-circle-fill', 'red', false, 3000);
				} else if (
					error.response.data.status in verificationCodeErrorStatusSet ||
					error.response.data.status === 'FAIL'
				) {
					this.updateResetEmailVerificationFieldError(true);
					this.updateResetEmailVerificationFieldMessage(error.response.data.message);
					NotificationStore.createNotification('TopCenter', '重置失败', 'imlui-iconfont-x-circle-fill', 'red', false, 3000);
				}
			});

		NotificationStore.deleteNotification(notificationSubmitting.id);
	}
}

export default new Authentication();