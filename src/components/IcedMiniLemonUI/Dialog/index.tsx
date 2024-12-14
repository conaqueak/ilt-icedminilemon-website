import * as React from 'react';
import ReactDOM from 'react-dom';
import { observer } from 'mobx-react';

interface BaseDialogProps {
	contentNode: React.ReactNode;
	width?: string;
	height?: string;
	maxHeight?: string;
	isOpen: boolean;
	leaveAnimationDurationMS?: number;
}

interface ManualClosableProps extends BaseDialogProps {
	manualClosable: true;
	manualCloseHandler: () => void;
}

interface NonManualClosableProps extends BaseDialogProps {
	manualClosable?: false;
	manualCloseHandler?: () => void;
}

type DialogProps = ManualClosableProps | NonManualClosableProps;

const Dialog: React.FC<DialogProps> = observer(({
	contentNode,
	width = '',
	height = '',
	maxHeight = '',
	isOpen,
	manualClosable = false,
	manualCloseHandler,
	leaveAnimationDurationMS = 0
}) => {
	const [isComponentRender, setIsComponentRender] = React.useState<boolean>(false);
	const [isComponentDisplay, setIsComponentDisplay] = React.useState<boolean>(false);
	const [isMouseInRightHalf, setIsMouseInRightHalf] = React.useState<boolean>(false);
	const [dialogClassName, setDialogClassName] = React.useState<string>('');

	const portalContainer = document.getElementById('root')!;

	React.useEffect(() => {
		const handleMouseMove = (event: MouseEvent) => {
			setIsMouseInRightHalf(event.clientX > window.innerWidth / 2);
		};

		if (!manualClosable || !isOpen) {
			window.removeEventListener('mousemove', handleMouseMove);
		} else if (isOpen) {
			window.addEventListener('mousemove', handleMouseMove);
		}
	}, [isOpen, manualClosable]);

	React.useEffect(() => {
		const className: string[] = ['imlui-dialog'];

		if (isComponentDisplay) {
			className.push('imlui-dialog-is-display');
		}

		if (isMouseInRightHalf) {
			className.push('imlui-dialog-is-mouse-on-right');
		}

		setDialogClassName(className.join(' '));
	}, [isComponentDisplay, isMouseInRightHalf]);

	React.useEffect(() => {
		let timer: NodeJS.Timeout;

		if (isOpen) {
			setIsComponentRender(true);
			timer = setTimeout(() => {
				setIsComponentDisplay(true);
			}, 10);
		} else {
			setIsComponentDisplay(false);
			timer = setTimeout(() => {
				setIsComponentRender(false);
			}, leaveAnimationDurationMS);
		}

		return () => {
			clearTimeout(timer);
		}
	}, [isOpen]);

	return isComponentRender && ReactDOM.createPortal(
		<div className={dialogClassName}>
			<div className="imlui-dialog-container">
				{manualClosable && <>
					<div className="imlui-dialog-close-button-left" onClick={manualCloseHandler}>
						<i className="imlui-iconfont-x-lg" />
					</div>
					<div className="imlui-dialog-close-button-right" onClick={manualCloseHandler}>
						<i className="imlui-iconfont-x-lg" />
					</div>
				</>}
				<div className="imlui-dialog-box" style={{ width: width, height: height, maxHeight: maxHeight }}>
					{contentNode}
				</div>
			</div>
		</div>
		, portalContainer);
});

export default Dialog;