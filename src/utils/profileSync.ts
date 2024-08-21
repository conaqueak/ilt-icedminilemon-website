import axios from 'axios';

import ProfileStore from '@/stores/profile';

import * as encryption from '@/utils/encryption';
import * as imageCodeConverter from '@/utils/imageCodeConverter';

import localStorageKeys from '@/config/localStorageKeys.json';

export default async function syncProfile() {
	const token = localStorage.getItem(localStorageKeys.user_token);
	const device = localStorage.getItem(localStorageKeys.device_id);

	if (!(token && device)) return;

	const requestData = await encryption.encrypt(JSON.stringify({
		token: token,
		device: device
	}));

	await axios.post('http://localhost:4000/api/auth/check-user-token-valid', requestData)
		.then(response => {
			if (response.data.isValid) {
				const userData = response.data.userData
				ProfileStore.updateUserId(userData.id);
				ProfileStore.updateNickname(userData.nickname);
				ProfileStore.updateAvatar(imageCodeConverter.convertImageBinaryToBase64(userData.avatar.data));
			} else {
				localStorage.removeItem(localStorageKeys.user_token);
				ProfileStore.updateUserId(undefined);
				ProfileStore.updateNickname(undefined);
			}
		})
		.catch(error => {
			console.error(error);

			ProfileStore.updateUserId(undefined);
			ProfileStore.updateNickname(undefined);
		});
}