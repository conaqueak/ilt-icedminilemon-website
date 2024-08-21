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
}

export default new Authentication();