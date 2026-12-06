let brKolona = prompt("Unesite broj kolona: ");
let brRedova = prompt("Unesite broj redova: ");

const KreiranjeRedova = (container) =>{
    const square = document.createElement('div');
    square.classList.add("square");
    container.appendChild(square);
}

const Pravljenje = () =>{
    for(let i = 0; i <= brKolona-1; i++){
        const container = document.createElement('div');
        container.classList.add("container");
        document.body.appendChild(container);
        for(let j = 0; j <= brRedova-1; j++){
            KreiranjeRedova(container);
        }
    }
}

Pravljenje();

const Bojenje = (square) =>{
    let boja = "#" + Math.floor(Math.random() * 16777215).toString(16);
    square.style.backgroundColor = boja;
}

const squares = document.querySelectorAll(".square");
squares.forEach((square) =>{
    square.addEventListener("mouseenter", () =>{
        Bojenje(square);
    });
})