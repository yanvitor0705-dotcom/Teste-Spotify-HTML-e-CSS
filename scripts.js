document.addEventListener("DOMContentLoaded", () => {

const artistsData = [
    { name: "No Doubt", image: "./img/No doubt.jpeg" },
    { name: "BTS", image: "./img/BTS.jpeg" },
    { name: "Chico Buarque", image: "./img/Chico Buarque.jpeg" },
    { name: "Dupla Sertaneja", image: "./img/Dupla sertaneja.jpeg" },
    { name: "Jorge e Mateus", image: "./img/Jorge e Mateus.jpeg" }
];

const albumsData = [
    { name: "Vmz Mix", artist: "Vmz", image: "./img/Vmz Mix.jpeg" },
    { name: "Release Radar", artist: "N sei", image: "./img/Release Radar.jpeg" },
    { name: "J-Pop Mix", artist: "BTS", image: "./img/J-Pop Mix.jpeg" },
    { name: "Daily Mix 2", artist: "Alek", image: "./img/Daily Mix 2.jpeg" },
    { name: "Daily Mix 3", artist: "Yung Li", image: "./img/Daily Mix 3.jpeg" }
];


    const artistGrid = document.querySelector('.artists-grid');
    const albumsGrid = document.querySelector('.albums-grid');

    
    artistsData.forEach( artist => {
        const artistCard = document.createElement('div')
        artistCard.classList.add('artist-card')

        artistCard.innerHTML = `
            <img src="${artist.image}" alt="imagem do ${artist.name}">
            <div>
                <h3>${artist.name}</h3>
                <p>artista</p>
                 <button class="play-button">
                <i class="fa-solid fa-play"></i>
            </button>
            </div>
        `

        artistGrid.appendChild(artistCard);
    })

    albumsData.forEach( album => {
        const albumCard = document.createElement('div')
        albumCard.classList.add('album-card')

        albumCard.innerHTML = `
            <img src="${album.image}" alt="imagem do ${album.name}">
            <div>
                <h3>${album.name}</h3>
                <p>${album.artist}</p>
                 <button class="play-button">
                <i class="fa-solid fa-play"></i>
            </button>
            </div>
        `

        albumsGrid.appendChild(albumCard);  

    
    })

})  


