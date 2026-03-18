
class Suggest {

	constructor() {
		this.page = document.querySelector('.wrapper');
		this.search = document.querySelector('.search-bar');
		this.suggestLine = this.createElement('div', 'suggest');
		this.page.appendChild(this.suggestLine);
		this.debounceTimer = null;

		this.search.addEventListener('input', () => {
			this.handleInput(this.search.value);
		})
	}

	async searchRepository(query) {
		return await fetch(`https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&per_page=5`)
		.then(response => response.json());
	}

	async handleInput(value) {
		if(!value) {
			this.suggestLine.style.display = 'none';
			clearTimeout(this.debounceTimer);
			return;
		}
		this.suggestLine.style.display = 'block';
		this.suggestLine.textContent = 'Загрузка...';

		clearTimeout(this.debounceTimer);
		this.debounceTimer = setTimeout(async () => {
			try {
				const repository = await this.searchRepository(value);
				this.addSuggestion(repository);
			} catch (error) {
				this.suggestLine.textContent = 'Ошибка';
				console.error('Ошибка:', error);
			}
		})
	}	

	createElement(tag, className) {
		const element = document.createElement(tag);
		if (className) {
			element.classList.add(className)
		}
		return element;
	}

	addSuggestion(repository) {
		this.suggestLine.innerHTML = '';
		repository.items.forEach(item => {
			let suggestion = this.createElement('div', 'suggest');
			suggestion.textContent = item.full_name;
			this.suggestLine.appendChild(suggestion);
		})
	}
}

new Suggest()
