import { toBase16 } from "@/utils/numberBaseConverter";

function generateRandomHex(length: number) {
	const hexCharacterSet = '0123456789ABCDEF';
	let result = '';

	for (let i = 0; i < length; i++) {
		result += hexCharacterSet[Math.floor(Math.random() * hexCharacterSet.length)];
	}

	return result;
}

export function generateIMLIdentifier() {
	// 获取当前13位时间戳，并转换为16进制表示。
	const timestampMS = toBase16(new Date().valueOf()).padStart(11, '0');

	// 生成四组随机4位16进制字符串。
	const randomHex1 = generateRandomHex(4);
	const randomHex2 = generateRandomHex(4);
	const randomHex3 = generateRandomHex(4);
	const randomHex4 = generateRandomHex(4);

	return `IML-${timestampMS}-${randomHex1}-${randomHex2}-${randomHex3}-${randomHex4}`;
}