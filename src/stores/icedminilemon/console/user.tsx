import { makeAutoObservable } from "mobx";

class User {
	constructor() {
		makeAutoObservable(this, {}, { autoBind: true });
	}

	isDialogOpen: boolean = false;
	isDialogClosing: boolean = false;
	isDialogRender: boolean = false;

	setIsDialogOpen = (boolean: boolean) => {
		this.isDialogOpen = boolean;
	}

	setIsDialogClosing = (boolean: boolean) => {
		this.isDialogClosing = boolean;
	}

	setIsDialogRender = (boolean: boolean) => {
		this.isDialogRender = boolean;
	}
}

export default new User();