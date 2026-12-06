let brKolona = prompt("Unesite broj kolona: ");
let brRedova = prompt("Unesite broj redova: ");

const KreiranjeRedova = (container) =>{
    const square = document.createElement('div');
    square.classList.add("square");
    container.appendChild(square);
}

for(let i = 0; i <= brKolona; i++){
    const container = document.createElement('div');
    container.classList.add("container");
    document.body.appendChild(container);
    for(let j = 0; j <= brRedova; j++){
        KreiranjeRedova(container);
    }
}
