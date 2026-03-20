window.addToFavorites = addToFavorites;
window.removeFromFavorites = removeFromFavorites;
const page = document.querySelector('.wrapper');
const selectedBar = document.querySelector('.selected');
const selectedRepoContainer = selectedBar.querySelector('.selected-repo');
const input = page.querySelector('.search-bar');
const resultsContainer = page.querySelector('.results');
let searchQuery = '';
let favorites = [];

let counter = 0;
const fn = () => {
  counter++;
};

function debounce(fn, time) {
	let timer
	return function () {
		clearTimeout(timer)
		timer = setTimeout(() => {
			fn.apply(this, arguments)
		}, time)
	}
};

const debounceSearch = debounce(async () => {
	searchQuery = input.value.trim();
	if (searchQuery.length >= 2) {
		resultsContainer.innerHTML = '<p>Поиск...</p>';
		const repos = await findRepo();
		renderResults(repos);
	} else {
		resultsContainer.innerHTML = '';
	}
}, 500);

input.addEventListener('input', debounceSearch);

async function renderResults(repos) {
	selectedRepoContainer.innerHTML = '';
	repos.forEach(element => {
		let repo = document.createElement('div');
		repo.classList.add('repo-item');
		repo.innerHTML = `
		<span>${element.full_name} - ${element.stargazers_count} ⭐</span>
		<button class='add-button' 
		onclick="addToFavorites('${element.full_name}', ${element.stargazers_count}, '${element.html_url}')">
		Добавить</button>`;
		resultsContainer.appendChild(repo);
	});
};

async function renderFavorites() {
	selectedRepoContainer.innerHTML = '';
	favorites.forEach((element, index) => {
		let favorite = document.createElement('div');
		favorite.classList.add('favorite-item');
		favorite.innerHTML = `
		<span>${element.full_name} - ${element.stargazers_count} ⭐</span>
		<button class='remove-button' 
		onclick='removeFromFavorites('${index}')>
		X</button>`;
		resultsContainer.appendChild(favorite);
	})
}

function addToFavorites(name, stars, url) {
	let favoriteRepo = {
		full_name: name,
		stargazers_count: stars,
		url: url
	};
	if (!favorites.some(fav => fav.full_name === name)) {
		favorites.push(favoriteRepo);
		renderFavorites(favorites);
	}
}

async function removeFromFavorites(index) {
	favorites.splice(index, 1);
  renderFavorites(favorites);
}

async function findRepo() {
	try {
		const params = new URLSearchParams({
      q: searchQuery,
      per_page: '5'
    });
		const url = `https://api.github.com/search/repositories?${params}`;
		const response = await fetch(url);
		if (response.ok) {
			const json = await response.json();
			return json.items || [];
		}
	} catch (error) {
		console.error('Ошибка:', error);
		return null;
	}
};
