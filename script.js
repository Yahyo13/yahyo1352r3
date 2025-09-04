let data = [
    {
        name: `Мама сшила штаны`,
        src: `./1.mp3`,
        title: `Мама сшила штаны из березовой коры`,
    },
    {
        name: `Cat`,
        src: `./2.mp3`,
        title: `UIOIOUIUOIUOUIUOIUOUIOUIOUIOUIOUIOUIOUIOUIOUI`,
    },
    {
        name: `Cow`,
        src: `./3.mp3`,
        title: `Ukraina polish`,
    }
]

let audio = document.querySelector(`audio`);
let h1 = document.querySelector(`h1`)
let h2 = document.querySelector(`h2`)
let btn = document.querySelector(`.btn`)
let index = 0


let next = ()=>{
    index = (index + 1)% data.length
    myFunction(index)
}

let back = ()=>{
    index = (index - 1 + data.length) % data.length
    myFunction(index)
}

let play = ()=>{
    if(audio.paused) {
        audio.play();

    }else{
        audio.pause();

    }

}

let myFunction = (i)=>{
    index = i

    audio.src = data[i].src
    h1.textContent = data[i].title
    h2.textContent = data[i].name
}

myFunction(index)