function carregar() {
    fetch('../json/banco.json')
        .then(response => response.json())
        .then(data => {

            const container = document.querySelector("#card_produto")

            data.produtos.forEach(produto => {

                const card = document.createElement("div")
                card.classList.add("card")

                const img = document.createElement("img")
                img.src = produto.imagem

                const titulo = document.createElement("h2")
                titulo.textContent = produto.nome

                const descricao = document.createElement("p")
                descricao.textContent = produto.descricao

                const preco = document.createElement("span")
                preco.classList.add("preco")
                preco.textContent = produto.preco

                const botao = document.createElement("button")
                botao.textContent = produto.botao

                card.appendChild(img)
                card.appendChild(titulo)
                card.appendChild(descricao)
                card.appendChild(preco)
                card.appendChild(botao)

                container.appendChild(card)
            })
        })
}

carregar()