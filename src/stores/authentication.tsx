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
}

export default new Authentication();