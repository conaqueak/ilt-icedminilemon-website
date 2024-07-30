export default function cropAvatar(fileOrBlob: File | Blob, fileName: string): Promise<File> {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.readAsDataURL(fileOrBlob);
		reader.onload = function (event) {
			if (!event.target || typeof event.target.result !== 'string') {
				reject(new Error('无法读取文件'));
				return;
			}

			const img = new Image();
			img.src = event.target.result;
			img.onload = function () {
				const size = Math.min(img.width, img.height);
				const x = (img.width - size) / 2;
				const y = (img.height - size) / 2;

				const canvas = document.createElement('canvas');
				const ctx = canvas.getContext('2d');

				if (!ctx) {
					reject(new Error('无法获取 canvas 上下文'));
					return;
				}

				canvas.width = size;
				canvas.height = size;

				ctx.drawImage(img, x, y, size, size, 0, 0, size, size);

				canvas.toBlob(
					blob => {
						if (blob) {
							const croppedFile = new File([blob], fileName, { type: 'image/png' });
							resolve(croppedFile);
						} else {
							reject(new Error('无法创建 Blob 对象'));
						}
					},
					'image/png'
				);
			};

			img.onerror = function () {
				reject(new Error('加载图像时发生错误'));
			};
		};

		reader.onerror = function () {
			reject(new Error('读取文件时发生错误'));
		};
	});
}