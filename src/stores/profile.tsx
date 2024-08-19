import { makeAutoObservable } from "mobx";
import axios from 'axios';

import * as encryption from '@/utils/encryption';
import deepCopy from "@/utils/deepCopy";

import localStorageKeys from '@/config/localStorageKeys.json';

class Profile {
	constructor() {
		makeAutoObservable(this, {}, { autoBind: true });
	}

	userId: undefined | string = undefined;
	nickname: undefined | string = undefined;

	updateUserId = (value: undefined | string) => {
		this.userId = value;
	}

	updateNickname = (value: undefined | string) => {
		this.nickname = value;
	}

	isProfileDialogueOpen: boolean = false;
	profileDialoguePage: string = 'device';

	updateIsProfileDialogueOpen = (boolean: boolean) => {
		this.isProfileDialogueOpen = boolean;

		switch (this.profileDialoguePage) {
			case 'token': this.requestTokenList(); break;
			case 'device': this.requestDeviceList(); break;
		}
	}

	updateProfileDialoguePage = (value: string) => {
		this.profileDialoguePage = value;

		switch (value) {
			case 'token': this.requestTokenList(); break;
			case 'device': this.requestDeviceList(); break;
		}
	}

	avatar: string = '';
	avatarUploaded: string = '';

	updateAvatar = (avatar: string) => {
		this.avatar = avatar;
	}

	updateAvatarUploaded = (avatar: string) => {
		this.avatarUploaded = avatar;
	}

	requestUploadAvatar = async (avatar: string) => {
		this.updateAvatarUploaded(avatar);

		const token = localStorage.getItem(localStorageKeys.user_token);

		if (token === null) return;

		const requestData = await encryption.encrypt(JSON.stringify({
			token: token,
			avatar: this.avatarUploaded
		}));

		const axiosInstance = axios.create({ timeout: 10000 });

		await axiosInstance.post('http://localhost:4000/api/user/upload-avatar', requestData)
			.then(response => {

			})
			.catch(error => {

			});
	}

	tokenList = [];
	tokenListSelected: number[] = [];

	updateTokenList = (list: []) => {
		this.tokenList = list;
	}

	requestTokenList = async () => {
		const token = localStorage.getItem(localStorageKeys.user_token);

		if (token === null) return;

		const requestData = await encryption.encrypt(JSON.stringify({
			token: token
		}));
		const axiosInstance = axios.create({ timeout: 10000 });

		await axiosInstance.post('http://localhost:4000/api/user/get-token-list', requestData)
			.then(async response => {
				const responseData = JSON.parse(await encryption.decrypt(response.data.encryptedData, response.data.encryptedSymKey));
				this.updateTokenList(responseData.tokenList.reverse());
			})
			.catch(error => {
				console.log(error);
			})
	}

	deviceList = [];
	deviceListSelected: number[] = [];

	updateDeviceList = (list: []) => {
		this.deviceList = list;
	}

	requestDeviceList = async () => {
		const token = localStorage.getItem(localStorageKeys.user_token);

		if (token === null) return;

		const requestData = await encryption.encrypt(JSON.stringify({
			token: token
		}));
		const axiosInstance = axios.create({ timeout: 10000 });

		await axiosInstance.post('http://localhost:4000/api/user/get-device-list', requestData)
			.then(async response => {
				const responseData = JSON.parse(await encryption.decrypt(response.data.encryptedData, response.data.encryptedSymKey));
				this.updateDeviceList(responseData.deviceList.reverse());
			})
			.catch(error => {
				console.log(error);
			})
	}
}

export default new Profile();