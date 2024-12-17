import * as React from 'react';
import ReactDOM from 'react-dom';
import { observer } from 'mobx-react';

interface TooltipProps {
	content: React.ReactNode;
	children: React.ReactElement;
	enterDelayMS?: number;
	leaveAnimationDurationMS?: number;
}

const Tooltip: React.FC<TooltipProps> = observer(({ content, children, enterDelayMS = 0, leaveAnimationDurationMS = 0 }) => {
	const [isTriggered, setIsTriggered] = React.useState<boolean>(false);
	const [isComponentRender, setIsComponentRender] = React.useState<boolean>(false);
	const [isComponentDisplay, setIsComponentDisplay] = React.useState<boolean>(false);
	const [tooltipClassName, setTooltipClassName] = React.useState<string>('');
	const [tooltipStyle, setTooltipStyle] = React.useState({});
	const tooltipRef = React.useRef<HTMLDivElement>(null);
	const triggerRef = React.useRef<HTMLElement>(null);

	const portalContainer = document.getElementById('root')!;

	React.useEffect(() => {
		let timer: NodeJS.Timeout;

		if (isTriggered) {
			setIsComponentRender(true);
			timer = setTimeout(() => {
				setIsComponentDisplay(true);
			}, enterDelayMS);
		} else if (isComponentRender) {
			setIsComponentDisplay(false);
			timer = setTimeout(() => {
				setIsComponentRender(false);
			}, leaveAnimationDurationMS);
		}

		return () => {
			clearTimeout(timer);
		}
	}, [isTriggered]);

	React.useEffect(() => {
		if (isComponentRender && triggerRef.current && tooltipRef.current) {
			const triggerRect = triggerRef.current.getBoundingClientRect();
			const tooltipRect = tooltipRef.current.getBoundingClientRect();

			setTooltipStyle({
				left: triggerRect.left + window.scrollX + (triggerRect.width - tooltipRect.width) / 2,
				top: triggerRect.top + window.scrollY - tooltipRect.height - 5 // 5像素偏移
			});
		}
	}, [isComponentRender]);

	React.useEffect(() => {
		const className: string[] = ['imlui-tooltip'];

		if (isComponentDisplay) {
			className.push('imlui-tooltip-is-display');
		}

		setTooltipClassName(className.join(' '));
	}, [isComponentDisplay]);

	React.useEffect(() => {
		const handleMouseEnter = () => setIsTriggered(true);
		const handleMouseLeave = () => setIsTriggered(false);

		if (triggerRef.current) {
			triggerRef.current.addEventListener('mouseenter', handleMouseEnter);
			triggerRef.current.addEventListener('mouseleave', handleMouseLeave);

			return () => {
				triggerRef.current?.removeEventListener('mouseenter', handleMouseEnter);
				triggerRef.current?.removeEventListener('mouseleave', handleMouseLeave);
			};
		}
	}, [triggerRef]);

	return (
		<>
			{React.cloneElement(children, { ref: triggerRef })}
			{isComponentRender && ReactDOM.createPortal(
				<div ref={tooltipRef} className={tooltipClassName} style={tooltipStyle}>
					{content}
				</div>,
				portalContainer
			)}
		</>
	);
});

export default Tooltip;
