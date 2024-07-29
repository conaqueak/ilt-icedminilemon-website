export default function compressImage(file: File, maxSizeByte: number): Promise<Blob> | void {
	if (file.type.split('/')[0] !== 'image') return;

	return new Promise<Blob>((resolve, reject) => {
		const compress = (img: HTMLImageElement, quality: number) => {
			return new Promise<Blob>((resolve, reject) => {
				const canvas = document.createElement('canvas');
				const ctx = canvas.getContext('2d');
				if (!ctx) {
					reject(new Error('无法获取 canvas 上下文'));
					return;
				}

				canvas.width = img.width;
				canvas.height = img.height;

				ctx.drawImage(img, 0, 0);

				canvas.toBlob(blob => {
					if (blob) {
						resolve(blob);
					} else {
						reject(new Error('无法创建 Blob 对象'));
					}
				}, 'image/jpeg', quality);
			});
		};

		const reader = new FileReader();
		reader.readAsDataURL(file);
		reader.onload = async function (event: ProgressEvent<FileReader>) {
			if (!event.target || !(event.target instanceof FileReader)) {
				reject(new Error('无法读取文件'));
				return;
			}
			const img = new Image();
			img.src = event.target.result as string;
			img.onload = async function () {
				let quality = 1;
				let blob = await compress(img, quality);
				while (blob.size > maxSizeByte && quality > 0) {
					quality -= 0.1;
					blob = await compress(img, quality);
				}
				resolve(blob);
			};
		};
		reader.onerror = error => reject(error);
	});
}
