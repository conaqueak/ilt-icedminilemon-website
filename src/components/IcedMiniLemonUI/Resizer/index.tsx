import * as React from 'react';
import { observer } from 'mobx-react';

import GlobalStore from '@/stores/global';

interface ResizeProps {
	width: number;
	height: number;
	top: number;
	left: number;
	direction: string;
	onChange: (direction: string, width: number, height: number, top: number, left: number, offsetX: number, offsetY: number) => void;
}

const Resizer: React.FC<ResizeProps> = observer((props) => {
	const { direction, width, height, top, left, onChange } = props;
	const resizeComponentRef = React.useRef<HTMLDivElement>(null);
	const [isResizing, setIsResizing] = React.useState(false);
	const initialMouseX = React.useRef(0);
	const initialMouseY = React.useRef(0);
	const initialElementWidth = React.useRef(0);
	const initialElementHeight = React.useRef(0);
	const initialElementTop = React.useRef(0);
	const initialElementLeft = React.useRef(0);
	const [resizeComponentClassName, setResizeComponentClassName] = React.useState(direction);

	React.useEffect(() => {
		const handleMouseMove = (event: MouseEvent) => {
			if (isResizing && resizeComponentRef.current) {
				const offsetX = event.clientX - initialMouseX?.current;
				const offsetY = event.clientY - initialMouseY?.current;
				onChange(direction, initialElementWidth.current, initialElementHeight.current, initialElementTop.current, initialElementLeft.current, offsetX, offsetY);
			}
		}

		const handleMouseUp = () => {
			setIsResizing(false);
			GlobalStore.updateGlobalMaskClassName('');
			GlobalStore.updateIsGlobalMaskOpen(false);
		}

		document.addEventListener('mousemove', handleMouseMove);
		document.addEventListener('mouseup', handleMouseUp);

		return () => {
			document.removeEventListener('mousemove', handleMouseMove);
			document.removeEventListener('mouseup', handleMouseUp);
		}
	}, [isResizing, initialMouseX, initialMouseY, onChange]);

	const handleMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
		event.preventDefault();
		setIsResizing(true);
		switch (direction) {
			case 'left-side': GlobalStore.updateGlobalMaskClassName('cursor-ew-resize'); break;
			case 'right-side': GlobalStore.updateGlobalMaskClassName('cursor-ew-resize'); break;
			case 'top-side': GlobalStore.updateGlobalMaskClassName('cursor-ns-resize'); break;
			case 'bottom-side': GlobalStore.updateGlobalMaskClassName('cursor-ns-resize'); break;
			case 'top-left-corner': GlobalStore.updateGlobalMaskClassName('cursor-nw-resize'); break;
			case 'top-right-corner': GlobalStore.updateGlobalMaskClassName('cursor-ne-resize'); break;
			case 'bottom-left-corner': GlobalStore.updateGlobalMaskClassName('cursor-ne-resize'); break;
			case 'bottom-right-corner': GlobalStore.updateGlobalMaskClassName('cursor-nw-resize'); break;
		}
		GlobalStore.updateIsGlobalMaskOpen(true);
		initialMouseX.current = event.clientX;
		initialMouseY.current = event.clientY;
		initialElementWidth.current = width;
		initialElementHeight.current = height;
		initialElementTop.current = top;
		initialElementLeft.current = left;
	}

	return (
		<div
			ref={resizeComponentRef}
			className={`imlui-resize ${resizeComponentClassName}`}
			onMouseDown={handleMouseDown}
		>

		</div>
	);
});

export default Resizer;