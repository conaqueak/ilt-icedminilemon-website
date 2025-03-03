import * as React from 'react';
import { observer } from 'mobx-react';

import * as IMLUI from '@/components/IcedMiniLemonUI/index';
import NotificationStore from '@/stores/notification';

const Notification: React.FC = observer(() => {
	return (
		<div id="icedminilemon-notification">
			<IMLUI.Notification.default positionClassname='top-left' queue={NotificationStore.notificationQueueTopLeft} />
			<IMLUI.Notification.default positionClassname='top-center' queue={NotificationStore.notificationQueueTopCenter} />
			<IMLUI.Notification.default positionClassname='top-right' queue={NotificationStore.notificationQueueTopRight} />
			<IMLUI.Notification.default positionClassname='bottom-left' queue={NotificationStore.notificationQueueBottomLeft} />
			<IMLUI.Notification.default positionClassname='bottom-center' queue={NotificationStore.notificationQueueBottomCenter} />
			<IMLUI.Notification.default positionClassname='bottom-right' queue={NotificationStore.notificationQueueBottomRight} />
		</div>
	);
});

export default Notification;