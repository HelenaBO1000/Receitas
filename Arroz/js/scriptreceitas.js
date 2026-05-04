
/*receitas.forEach((elemento, indice, proprioArray) => {
    const divReceitas = document.querySelector("#receitas")
    const listinha = document.createElement("li")
    listinha.classList.add("listinha")
    const imagem = document.createElement("img")
    imagem.classList.add("imagem")
    const h1 = document.createElement("h1")
    h1.classList.add("h1")
    const p = document.createElement("p")
    p.classList.add("p")
    const br = document.createElement("br")
    p.classList.add("br")
    const descr = document.createElement("p")
    descr.classList.add("descr")
h1.textContent = `Nome: ${elemento.nome}`;
listinha.appendChild(h1)
listinha.appendChild(br)
p.textContent = `Descrição: ${elemento.descricao} `;
listinha.appendChild(p)
divReceitas.appendChild(listinha)
imagem.src = elemento.foto
imagem.alt=`foto do prato ${elemento.nome}`;
divReceitas.appendChild(imagem)
descr.textContent = `Ingredientes: ${elemento.ingredientes} Preparo: ${elemento.preparo}`;
divReceitas.appendChild(descr) 
});*/
receitas.forEach((elemento) => {

    const listaIngredientes = elemento.ingredientes
        .map(item => `<li>${item}</li>`)
        .join("");

    document.getElementById("Receitas").innerHTML += `
        <div class="comida">
            <h1 class="nome">Nome: ${elemento.nome}</h1>
            <br>
            <p class="descri">Descrição: ${elemento.descricao}</p>
            <img class="imagem" src="${elemento.foto}" alt="foto do prato ${elemento.nome}">
            
            <p class="listinha">Ingredientes:</p>
            <ul>
                ${listaIngredientes}
            </ul>

            <p class="preo">Preparo: ${elemento.preparo}</p>
        </div>
    `;
});