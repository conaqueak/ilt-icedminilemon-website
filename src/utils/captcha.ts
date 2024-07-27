export default function generateCAPTCHACode(canvasElementId: string, width: number, height: number, code?: string): string {
	// 获取随机数字
	function getRandomNumber(min: number, max: number): number {
		return Math.trunc(Math.random() * (max - min) + min);
	}
	// 获取随机颜色
	function getRandomColor(min: number, max: number): string {
		return `rgb(${getRandomNumber(min, max)}, ${getRandomNumber(min, max)}, ${getRandomNumber(min, max)})`
	}

	const canvas: any = document.getElementById(canvasElementId);
	const ctx = canvas.getContext('2d');

	// 设置背景颜色
	ctx.fillStyle = getRandomColor(180, 230);
	// 绘制背景
	ctx.fillRect(0, 0, width, height);

	// 验证码字符池
	const characterSet = '123456789ABCDEFGHIJKLMNPQRSTUVWXYZ';
	const verificationCodeLength = 6;
	let verificationCode = '';
	for (let i = 0; i < verificationCodeLength; i++) {
		// 检查是否指定了验证码内容，如果未指定则随机获取验证码字符池中的一个字符
		let character;
		if (code === undefined) {
			character = characterSet[getRandomNumber(0, characterSet.length)];
		} else {
			character = code[i];
		}
		verificationCode += character;
		// 随机获取倾斜角度
		const rotation = getRandomNumber(-20, 20);
		// 设置字体
		const fontRandomSizeMinimum = height * 0.65;
		const fontRandomSizeMaximum = height * 0.75;
		ctx.font = `${getRandomNumber(fontRandomSizeMinimum, fontRandomSizeMaximum)}px Simhei`;
		// 设置文字基线
		ctx.textBaseline = 'top';
		// 设置文字颜色
		ctx.fillStyle = getRandomColor(80, 150);
		// 保存
		ctx.save();

		const translateRandomMarginTop = height * 0.16;
		const translateRandomMarginLeft = width * 0.12;
		const translateRandomTextSpacing = width * 0.13;
		ctx.translate(translateRandomMarginLeft + translateRandomTextSpacing * i, translateRandomMarginTop);
		ctx.rotate(rotation * Math.PI / 180);
		ctx.fillText(character, 0, 0);
		ctx.restore();
	}

	// 生成干扰线段
	for (let i = 0; i < 5; i++) {
		ctx.beginPath();
		ctx.moveTo(getRandomNumber(0, width), getRandomNumber(0, height));
		ctx.lineTo(getRandomNumber(0, width), getRandomNumber(0, height));
		ctx.strokeStyle = getRandomColor(80, 150);
		ctx.closePath();
		ctx.stroke();
	}

	// 生成干扰点阵
	for (let i = 0; i < 40; i++) {
		ctx.beginPath();
		ctx.arc(getRandomNumber(0, width), getRandomNumber(0, height), 1, 0, 2 * Math.PI);
		ctx.closePath();
		ctx.fillStyle = getRandomColor(80, 150);
		ctx.fill();
	}

	return verificationCode.toUpperCase();
}