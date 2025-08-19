/*
quando clicar no pokémon da listagem  temos que esconder o cartão do pokémon aberto e mostrar o cartão correspondente ao que foi selecionado na listagem

pra isso vamos precisar trabalhar com 2 elementos
1- listagem
2- cartao do pokémon

precisamos criar 2 variaveis no js pra trabalhar com os elementos da tela

vamos precisar trabalhar com um evento de clique feito pelo usuário na listagem de pokemons

- remover a classe aberto só do cartao que esta aberto

- ao clicar em pokemon da listagem pegamos o id para saber qual cartao mostrar

- remover a classe "ativo"  que marca o pokemon selecionado

- adicionar a classe "ativo" no item da lista selecionado
*/


/* precisamos criar 2 variaveis no js pra trabalhar com os elementos da tela */
const listaSelecaoPokemons = document.querySelectorAll('.pokemon')
const pokemonsCard = document.querySelectorAll('.cartao-pokemon')

listaSelecaoPokemons.forEach(pokemon => {

    // vamos precisar trabalhar com um evento de clique feito pelo usuário na listagem de pokemons
    pokemon.addEventListener('click', () => {

        //- remover a classe aberto só do cartao que esta aberto
        const cartaoPokemonAberto = document.querySelector('.aberto')
        cartaoPokemonAberto.classList.remove('aberto')

        //- ao clicar em pokemon da listagem pegamos o id para saber qual cartao mostrar
        const idPokemonSelecionado = pokemon.attributes.id.value

        const cartaoPokemonParaAbrir = document.getElementById('cartao-' + idPokemonSelecionado) 
        cartaoPokemonParaAbrir.classList.add('aberto')

        //- remover a classe "ativo"  que marca o pokemon selecionado
        const pokemonAtivoNaListagem = document.querySelector('.ativo')
        pokemonAtivoNaListagem.classList.remove('ativo')

        //- adicionar a classe "ativo" no item da lista selecionado
        const pokemonSelecionadoNaListagem = document.getElementById(idPokemonSelecionado)
        pokemonSelecionadoNaListagem.classList.add('ativo')

    })
})