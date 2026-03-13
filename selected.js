
class Select {
	constructor() {
		this.selectedBar = document.querySelector('.selected');
		this.selectedRepo = this.createSelectedRepo('div', 'selected-repo');
		this.selectedBar.appendChild(this.selectedRepo);
	}

	createSelectedRepo(tag, className) {
		const element = document.createSelectedRepo(tag);
		if (className) {
			element.classList.add(className)
		}
		return element;
	}
}

new Select()