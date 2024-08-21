import * as identifier from '@/utils/identifier';
import localStorageKeys from '@/config/localStorageKeys.json';

export default function markDevice() {
	const storedDeviceId = localStorage.getItem('device');

	if (storedDeviceId === null || !/^IML-[0-9A-F]{11}(-[0-9A-F]{4}){4}$/.test(storedDeviceId)) {
		const newDeviceId = identifier.generateIMLIdentifier();

		localStorage.setItem(localStorageKeys.device_id, newDeviceId);
	}
}