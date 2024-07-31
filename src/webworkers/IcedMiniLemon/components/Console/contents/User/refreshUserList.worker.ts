import axios from 'axios';
import * as encryption from '@/utils/encryption';

import config from '@/../config.json';
import devConfig from '@/../developmentConfig.json';
import proConfig from '@/../productionConfig.json';
let envConfig: any;
if (config.ENVIRONMENT === 'DEVELOPMENT') {
	envConfig = devConfig;
} else {
	envConfig = proConfig;
}

const ctx: Worker = self as any;

ctx.onmessage = async () => {
	try {
		const response = await axios.post(`${envConfig.SERVER_HOST}/api/user/get-user-list`);
		const responseData = JSON.parse(await encryption.decrypt(response.data.encryptedData, response.data.encryptedSymKey));
		ctx.postMessage(responseData);
	} catch (error) {
		console.error(error);
	}
};