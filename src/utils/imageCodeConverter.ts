export function convertImageBinaryToBase64(binary: number[]): string {
	const base64 = btoa(
		new Uint8Array(binary).reduce((data, byte) => data + String.fromCharCode(byte), '')
	);
	return `data:image/jpeg;base64,${base64}`;
}

export async function convertImageFileToBase64(file: File): Promise<string> {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = (e: any) => {
			resolve(e.target.result as string); // 返回 BASE64 编码结果
		};
		reader.onerror = (error) => {
			reject(error); // 如果发生错误，则拒绝 Promise
		};
		reader.readAsDataURL(file);
	});
}
