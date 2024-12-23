import * as React from 'react';
import { observer } from 'mobx-react';

interface SkeletonProps {
	width?: string;
	height?: string;
	shape?: "square" | "circle";
	radius?: string;
	animate?: boolean;
}

const Upload: React.FC<SkeletonProps> = observer(({
	width = 'auto',
	height = '16px',
	shape = 'square',
	radius,
	animate = true
}) => {
	const [className, setClassName] = React.useState<string>('');

	React.useEffect(() => {
		const classNameList = ['imlui-skeleton'];

		if (shape === 'square') {
			classNameList.push('imlui-skeleton-square');
		} else if (shape === 'circle') {
			classNameList.push('imlui-skeleton-circle');
		}

		if (animate) {
			classNameList.push('imlui-skeleton-animate');
		}

		setClassName(classNameList.join(' '));
	}, [shape, animate]);

	return (
		<div className={className} style={{ width: width, height: height, borderRadius: radius }}>

		</div>
	);
});

export default Upload;