import * as React from 'react';
import { observer } from 'mobx-react';

import * as IMLUI from '@/components/IcedMiniLemonUI/index';
import NotificationStore from '@/stores/notification';

import deepCopy from '@/utils/deepCopy';

interface typeProps {
	data: any;
	additionalClass?: string;
	additionalStyle?: {};
}

const Notification: React.FC<typeProps> = observer(({ data, additionalClass, additionalStyle }) => {
	data = deepCopy(data);

	let defaultAnimationClassName = '';
	if (/^Top/.test(data.position)) {
		defaultAnimationClassName = ' enter-from-above';
	} else {
		defaultAnimationClassName = ' enter-from-below';
	}

	const [notificationAnimationClassInjector, setNotificationAnimationClassInjector] = React.useState(defaultAnimationClassName);

	let timeout = React.useRef<any>(null);
	const isStarted = React.useRef<boolean>(false);

	function start(durationMs: number) {
		if (isStarted.current) return; // 防止重复调用
		data.autoCloseStartTimestampMS = new Date().valueOf();
		NotificationStore.updateNotification(data.id, data);
		timeout.current = setTimeout(() => {
			handleClose();
		}, durationMs);
		isStarted.current = true;
	}

	function stop() {
		data.autoCloseDelayMS = data.autoCloseDelayMS - (new Date().valueOf() - data.autoCloseStartTimestampMS);
		NotificationStore.updateNotification(data.id, data);
		if (timeout.current) {
			clearTimeout(timeout.current);
			timeout.current = null;
		}
		isStarted.current = false;
	}

	const handleClose = () => {
		if (/^Top/.test(data.position)) {
			setNotificationAnimationClassInjector(' leave-to-above');
		} else {
			setNotificationAnimationClassInjector(' leave-to-below');
		}

		setTimeout(() => {
			NotificationStore.deleteNotification(data.id);
		}, 200);
	};

	React.useEffect(() => {
		if (data.autoCloseDelayMS > 0) {
			start(data.autoCloseDelayMS);
		}

		const temp = setTimeout(() => {
			setNotificationAnimationClassInjector('');
		}, 200);

		return () => {
			if (timeout.current) clearTimeout(timeout.current);
			clearTimeout(temp);
		};
	}, []);

	const isMouseLeaveStart = data.autoCloseDelayMS > 0 ? () => { start(data.autoCloseDelayMS) } : () => { };
	const isMouseEnterStop = data.autoCloseDelayMS > 0 ? () => { stop() } : () => { };
	let iconColorStyle = { color: 'var(--color-theme-5)' };
	switch (data.iconColor) {
		case 'theme': iconColorStyle = { color: 'var(--color-theme-5)' }; break;
		case 'green': iconColorStyle = { color: 'var(--color-green-5)' }; break;
		case 'red': iconColorStyle = { color: 'var(--color-red-5)' }; break;
		case 'gray': iconColorStyle = { color: 'var(--color-gray-5)' }; break;
		default: iconColorStyle = { color: 'var(--color-theme-5)' };
	}

	return (
		<div
			className={`imlui-notification${notificationAnimationClassInjector}${additionalClass ? ` ${additionalClass}` : ""}`}
			style={additionalStyle ? additionalStyle : {}}
			onMouseEnter={isMouseEnterStop}
			onMouseLeave={isMouseLeaveStart}
		>
			<div className="icon-title-notification">
				{data.iconClassName === '_loading' && <IMLUI.Loading.default size='20px' />}
				{data.iconClassName !== '_loading' && <i className={data.iconClassName} style={iconColorStyle} />}
				<div>{data.content}</div>
			</div>
		</div >
	);
});

export default Notification;