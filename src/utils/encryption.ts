import JSEncrypt from 'jsencrypt';
import CryptoJS from 'crypto-js';
import axios from 'axios';

export async function encrypt(data: string) {
	// 生成随机的16位对称密钥
	const symKey = CryptoJS.lib.WordArray.random(16).toString(CryptoJS.enc.Hex);

	// 使用对称加密对明文数据进行加密
	const encryptedData = CryptoJS.AES.encrypt(data, symKey).toString();

	let encryptedSymKey;

	// 使用非对称加密对对称密钥进行加密
	await axios.post('http://localhost:4000/api/gen/get-server-pub-key')
		.then(async (response) => {
			const encryptor = new JSEncrypt();
			encryptor.setPublicKey(response.data.key);
			encryptedSymKey = encryptor.encrypt(symKey);
		})
		.catch(error => {
			console.error('未能获取非对称公钥：', error);
		});

	// 返回加密后的数据和加密后的对称密钥
	return { encryptedData: encryptedData, encryptedSymKey: encryptedSymKey };
}

export async function decrypt(encryptedData: string, encryptedSymKey: string) {
	// 定义对称密钥的容器
	let symKey: string | false = '';

	// 读取非对称私钥
	await axios.get('/keys/client-private-key.pem')
		.then(async (response) => {
			// 对加密后的对称密钥进行解密
			const decryptor = new JSEncrypt();
			decryptor.setPrivateKey(response.data);
			symKey = decryptor.decrypt(encryptedSymKey);
		})
		.catch(error => {
			console.error('未能获取非对称私钥：', error);
		});

	// 对加密后的明文数据进行解密
	const data = CryptoJS.AES.decrypt(encryptedData, symKey).toString(CryptoJS.enc.Utf8);

	// 返回解密后的明文数据
	return data;
}