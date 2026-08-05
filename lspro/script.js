const BASE_URL = "https://api.themoviedb.org/3/movie/top_rated";

const IMAGE = "https://image.tmdb.org/t/p/w500";

const API_KEY = "cdd52868387ab6f9a3f5d0a85198da5c";

searchinput = document.getElementById("searchinput")
searchBtn = document.getElementById("searchBtn")
message = document.getElementById("message")
container = document.getElementById("container")

getMovie()

async function getMovie(){
    try{
        const response = await fetch(`${BASE_URL}?api_key=${API_KEY}`);
       // console.log(response)
       const data = await response.json()
       displayMovie(data.results)

       console.log(response)
    } 
    catch(error){
        console.log(error)
    }
}
function displayMovie(movies){
    container.innerHTML=""
    movies.forEach(movie => {
        const card = document.createElement("div")

        const poster = IMAGE + movie.poster_path;

        card.innerHTML = `
        <img src = "${poster}"/>
        `

        container.appendChild(card)
    });
}