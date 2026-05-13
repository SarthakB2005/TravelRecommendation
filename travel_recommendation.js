let travelData = {};

fetch('travel_recommendation_api.json')
.then(response => response.json())
.then(data => {
travelData = data;
console.log(data);
});

const searchBtn = document.getElementById('searchBtn');
const clearBtn = document.getElementById('clearBtn');

searchBtn.addEventListener('click', searchFunction);

function searchFunction(){

const input = document
.getElementById('searchInput')
.value
.toLowerCase();

let results = [];

if(input.includes('beach')){
results = travelData.beaches;
}

else if(input.includes('temple')){
results = travelData.temples;
}

else if(input.includes('country')){
results = travelData.countries;
}

displayResults(results);
}

function displayResults(results){

const resultsDiv =
document.getElementById('results');

resultsDiv.innerHTML = '';

results.forEach(item => {

resultsDiv.innerHTML += `

<div class="card">

<img src="${item.imageUrl}">

<h2>${item.name}</h2>

<p>${item.description}</p>

</div>

`;

});
}

clearBtn.addEventListener('click', () => {

document.getElementById('results').innerHTML = '';

document.getElementById('searchInput').value = '';

});