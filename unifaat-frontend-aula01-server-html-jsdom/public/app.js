

//document.addEventListener("DOMContentLoaded", async () => {
const names = [
    "Ana Martins",
    "Carlos Souza",
    "Fernanda Lima",
    "João Oliveira",
    "Mariana Costa",
    "Pedro Almeida",
    "Camila Rocha",
    "Lucas Fernandes",
    "Beatriz Gomes"
];


// Obter os elementos 
const sectionListElement = document.getElementById("list-container");
const inputListAddElement = document.getElementById("list-add");
const buttonListAddElement = document.getElementsByClassName("btn")[0];

console.log(sectionListElement, inputListAddElement, buttonListAddElement)


// Criar Lista
const list = document.createElement('ul');
sectionListElement.appendChild(list);

{/* <i class="fa-solid fa-trash"></i> */}

// Adicionar string
buttonListAddElement.addEventListener('click',() => {

    if(inputListAddElement.value === ''){
        return alert('Digite Algo!');
    }

    const valor = inputListAddElement.value;
    
    const element = document.createElement('li');

    element.innerHTML = valor;
    list.appendChild(element)
    
    const icon = document.createElement('i');
    icon.classList.add('fa-solid');
    icon.classList.add('fa-trash');

    element.append(icon)

    icon.addEventListener('click',()=>{
            element.remove()
        })
    inputListAddElement.value = ''
    inputListAddElement.focus()
})
