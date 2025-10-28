const pokemon_image = document.getElementById('pokemon_image')
const pokemon_number = document.getElementById('pokemon_number')
const pokemon_name = document.getElementById('pokemon_name')

// note aqui a variável não pode estar com - somente underline _
const input_search = document.getElementById('input_search')
const btn_search = document.getElementById('btn-search')

const btn_prev = document.getElementById('btn-prev')
const btn_next = document.getElementById('btn-next')

let searchPokemon = 1



// fetch('https://pokeapi.co/api/v2/pokemon/ditto')
//     .then((res) => res.json() ) // res --> permite que a gente trata a api como se fosse um objeto js (ou converte)
//     .then((data) => {  // vai armazenar todos os dados desse cara acima (res)
//         //console.log(data.name)
//         // console.log(data.id)
//          //console.log(data)
//          console.log(data.sprites.versions['generation-v']['black-white']['animated']['front_default'])
//          pokemon_name.innerText = data.name
//          pokemon_number.innerText = data.id
//          pokemon_image.src = data.sprites.versions['generation-v']['black-white']['animated']['front_default']

//     })
//     .catch((err) => console.log(err))


function renderPokemon(pokemon) {
    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
        .then((res) => res.json()) // res --> permite que a gente trata a api como se fosse um objeto js (ou converte)
        .then((data) => {  // vai armazenar todos os dados desse cara acima (res)
            //console.log(data.name)
            // console.log(data.id)
            //console.log(data)
            console.log(data.sprites.versions['generation-v']['black-white']['animated']['front_default'])
            pokemon_name.innerText = data.name
            pokemon_number.innerText = data.id
            pokemon_image.src = data.sprites.versions['generation-v']['black-white']['animated']['front_default']
            searchPokemon = data.id
        })
}

btn_search.addEventListener('click', function(e){
    e.preventDefault()
    renderPokemon(input_search.value)
})

btn_next.addEventListener('click', () => {
    searchPokemon++
    renderPokemon(searchPokemon)
})

btn_prev.addEventListener('click', () => {
    if(searchPokemon > 1){
        searchPokemon--
        renderPokemon(searchPokemon)
    }
})

renderPokemon('pikachu')