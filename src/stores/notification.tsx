import { makeAutoObservable } from "mobx";

import * as identifier from '@/utils/identifier';

class Notification {
	constructor() {
		makeAutoObservable(this, {}, { autoBind: true });
	}

	notificationQueueTopLeft: any = {};
	notificationQueueTopCenter: any = {};
	notificationQueueTopRight: any = {};

	notificationQueueBottomLeft: any = {};
	notificationQueueBottomCenter: any = {};
	notificationQueueBottomRight: any = {};

	positionToQueueObject = (position: string) => {
		switch (position) {
			case 'TopLeft': return this.notificationQueueTopLeft;
			case 'TopCenter': return this.notificationQueueTopCenter;
			case 'TopRight': return this.notificationQueueTopRight;
			case 'BottomLeft': return this.notificationQueueBottomLeft;
			case 'BottomCenter': return this.notificationQueueBottomCenter;
			case 'BottomRight': return this.notificationQueueBottomRight;
			default: return this.notificationQueueTopCenter;
		}
	}

	searchNotificationPosition = (id: string) => {
		switch (true) {
			case id in this.notificationQueueTopLeft: return 'TopLeft';
			case id in this.notificationQueueTopCenter: return 'TopCenter';
			case id in this.notificationQueueTopRight: return 'TopRight';
			case id in this.notificationQueueBottomLeft: return 'BottomLeft';
			case id in this.notificationQueueBottomCenter: return 'BottomCenter';
			case id in this.notificationQueueBottomRight: return 'BottomRight';
			default: return 'None';
		}
	}

	createNotification = (position: string, content: string, iconClassName: string = '', iconColor: string = 'theme', isManualClosable: boolean = false, autoCloseDelayMS: number = 0) => {
		const id = identifier.generateIMLIdentifier();

		const notification = {
			id: id,
			position: position,
			content: content,
			iconClassName: iconClassName,
			iconColor: iconColor,
			isManualClosable: isManualClosable,
			autoCloseDelayMS: autoCloseDelayMS,
			autoCloseStartTimestampMS: new Date().valueOf()
		}

		this.positionToQueueObject(position)[`${id}`] = notification;

		return notification;
	}

	updateNotification = (id: string, Queue: any) => {
		this.positionToQueueObject(this.searchNotificationPosition(id))[`${id}`] = Queue;
	}

	deleteNotification = (id: string) => {
		delete this.positionToQueueObject(this.searchNotificationPosition(id))[`${id}`];
	}
}

export default new Notification();