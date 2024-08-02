import { makeAutoObservable } from "mobx";

class Global {
	constructor() {
		makeAutoObservable(this, {}, { autoBind: true });
	}

	isGlobalMaskOpen: boolean = false;
	globalMaskClassName: string = '';

	updateIsGlobalMaskOpen = (boolean: boolean) => {
		this.isGlobalMaskOpen = boolean;
	}

	updateGlobalMaskClassName = (value: string) => {
		this.globalMaskClassName = value;
	}
}

export default new Global();