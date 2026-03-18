

class Select {
	constructor() {
		this.page = document.querySelector('.wrapper')
		this.selectedBar = document.querySelector('.selected');
		this.selectedRepoContainer = this.querySelector('.selected-repo');
		this.allSelectedRepos = [];
	}

	createElement(tag, className) {
		const element = document.createElement(tag);
		if (className) {
			element.classList.add(className)
		}
		return element;
	}

	addRepo(repoData) {
		this.allSelectedRepos.push(repoData);
		console.log('Добавлен:', repoData);
		this.renderSelected();
	}

	renderSelected() {
		this.selectedRepoContainer.innerHTML = '';
		this.allSelectedRepos.forEach(repo => {
			const repo = this.createElement('div', '.repo-item');
			repo.textContent = `${repo_name} - ${repo_stars}`
		});
		this.selectedRepoContainer.appendChild(repo);
	}
}

new Select()
