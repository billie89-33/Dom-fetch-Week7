const pokeContainer = document.getElementById("pokemon-container");

// fetch("https://pokeapi.co/api/v2/pokemon/")
//   .then((response) => response.json())
//   .then((data) => {
//     console.log(data);
//     const newDiv = document.createElement("div");
//     const pokeName = document.createElement("h3");
//     pokeName.textContent = data.name;

//     const pokeIMG = document.createElement("img");
//     pokeIMG.src = data.sprites.front_default;
//     pokeContainer.appendChild(pokeName);
//     pokeContainer.appendChild(pokeIMG);
//   });





const fetchBtn = document.getElementById("findPoke");

fetchBtn.addEventListener("click", () => {
    const inputPoke = document.getElementById("pokename");
    



    fetch(`https://pokeapi.co/api/v2/pokemon/${inputPoke.value}`)
        .then((response) => response.json())
        .then((data) => {

            const newDiv = document.createElement("div");
            const pokeName = document.createElement("h3");
            pokeName.textContent = data.name;

            const pokeIMG = document.createElement("img");
            pokeIMG.src = data.sprites.front_default;

            const deleteBtn = document.createElement("button");

            deleteBtn.addEventListener("click", () => {
                newDiv.remove();
            });

            

            newDiv.appendChild(pokeName);
            newDiv.appendChild(pokeIMG);
            newDiv.appendChild(deleteBtn);

            pokeContainer.appendChild(newDiv);
        });
});