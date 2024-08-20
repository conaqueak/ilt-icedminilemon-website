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

	updateTokenListSelected = (list: number[]) => {
		this.tokenListSelected = list;
	}

	addItemIntoTokenListSelected = (index: number) => {
		this.tokenListSelected.push(index);
		this.updateTokenListSelected(deepCopy(this.tokenListSelected));
	}

	removeItemFromTokenListSelected = (index: number) => {
		this.tokenListSelected.splice(this.tokenListSelected.indexOf(index), 1);
		this.updateTokenListSelected(deepCopy(this.tokenListSelected));
	}

	toggleItemFromTokenListSelected = (index: number) => {
		if (this.tokenListSelected.includes(index)) {
			this.removeItemFromTokenListSelected(index);
		} else {
			this.addItemIntoTokenListSelected(index);
		}
	}

	clearItemFromTokenListSelected = () => {
		this.updateTokenListSelected([]);
	}

	selectAllItemFromTokenList = () => {
		this.updateTokenListSelected(Array.from({ length: this.tokenList.length }, (_, index) => index));
	}

	toggleAllItemFromTokenListSelected = () => {
		let array: number[] = [];

		this.tokenList.map((_, index) => {
			if (!this.tokenListSelected.includes(index)) {
				array.push(index);
			}
		});

		this.updateTokenListSelected(array);
	}

	requestRemoveToken = async (removeTokenList: any[]) => {
		const token = localStorage.getItem(localStorageKeys.user_token);

		if (
			token === null ||
			removeTokenList.length === 0
		) return;

		const requestData = await encryption.encrypt(JSON.stringify({
			token: token,
			removeTokenList: removeTokenList
		}));
		const axiosInstance = axios.create({ timeout: 10000 });

		await axiosInstance.post('http://localhost:4000/api/user/remove-token', requestData)
			.then(response => {
				this.clearItemFromTokenListSelected();
				this.requestTokenList();
			})
			.catch(error => {
				console.log(error);
			})
	}

	requestRemoveSelectedToken = () => {
		let removeTokenList: any[] = [];
		this.tokenListSelected.map((index, _) => {
			removeTokenList.push((this.tokenList[index] as any).id);
		});

		this.requestRemoveToken(removeTokenList);
	}

	requestRemoveAllToken = () => {
		let removeTokenList: any[] = [];
		this.tokenList.map((token, _) => {
			removeTokenList.push((token as any).id);
		});

		this.requestRemoveToken(removeTokenList);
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

	updateDeviceListSelected = (list: number[]) => {
		this.deviceListSelected = list;
	}

	addItemIntoDeviceListSelected = (index: number) => {
		this.deviceListSelected.push(index);
		this.updateDeviceListSelected(deepCopy(this.deviceListSelected));
	}

	removeItemFromDeviceListSelected = (index: number) => {
		this.deviceListSelected.splice(this.deviceListSelected.indexOf(index), 1);
		this.updateDeviceListSelected(deepCopy(this.deviceListSelected));
	}

	toggleItemFromDeviceListSelected = (index: number) => {
		if (this.deviceListSelected.includes(index)) {
			this.removeItemFromDeviceListSelected(index);
		} else {
			this.addItemIntoDeviceListSelected(index);
		}
	}

	clearItemFromDeviceListSelected = () => {
		this.updateDeviceListSelected([]);
	}

	selectAllItemFromDeviceList = () => {
		this.updateDeviceListSelected(Array.from({ length: this.deviceList.length }, (_, index) => index));
	}

	toggleAllItemFromDeviceListSelected = () => {
		let array: number[] = [];

		this.deviceList.map((_, index) => {
			if (!this.deviceListSelected.includes(index)) {
				array.push(index);
			}
		});

		this.updateDeviceListSelected(array);
	}

	requestRemoveDevice = async (removeDeviceList: any[]) => {
		const token = localStorage.getItem(localStorageKeys.user_token);

		if (
			token === null ||
			removeDeviceList.length === 0
		) return;

		const requestData = await encryption.encrypt(JSON.stringify({
			token: token,
			removeDeviceList: removeDeviceList
		}));
		const axiosInstance = axios.create({ timeout: 10000 });

		await axiosInstance.post('http://localhost:4000/api/user/remove-device', requestData)
			.then(response => {
				this.clearItemFromDeviceListSelected();
				this.requestDeviceList();
			})
			.catch(error => {
				console.log(error);
			})
	}

	requestRemoveSelectedDevice = () => {
		let removeDeviceList: any[] = [];
		this.deviceListSelected.map((index, _) => {
			removeDeviceList.push((this.deviceList[index] as any).id);
		});

		this.requestRemoveDevice(removeDeviceList);
	}

	requestRemoveAllDevice = () => {
		let removeDeviceList: any[] = [];
		this.deviceList.map((device, _) => {
			removeDeviceList.push((device as any).id);
		});

		this.requestRemoveDevice(removeDeviceList);
	}
}

export default new Profile();