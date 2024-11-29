import * as React from 'react';
import { observer } from 'mobx-react';

import Notification from './Notification';

interface typeProps {
	positionClassname: string;
	queue: any;
}

const NotificationQueue: React.FC<typeProps> = observer(({ positionClassname, queue }) => {
	const notificationQueue = queue;
	const notificationContainer = Object.keys(notificationQueue).length > 0 ? (
		<div className={positionClassname}>
			{Object.values(notificationQueue).map((element: any) => (
				<React.Fragment key={element.id}>
					<Notification data={element} />
				</React.Fragment>
			))}
		</div>
	) : null;

	return (
		<>
			{notificationContainer}
		</>
	);
});

export default NotificationQueue;