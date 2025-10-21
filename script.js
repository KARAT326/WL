const searchInput = document.getElementById('search');
const suggestionsList = document.getElementById('suggestions');

const titles = [
    { name: "Аватар: Легенда об Аанге", url: "/Аватар.html", img: "https://www.soyuz.ru/public/uploads/files/3/7614082/2022111118275305a5af4e7f.jpg" },
    { name: "Блич", url: "/Блич.html", img: "https://animego.me/upload/anime/images/67dff0ab19404789136484.jpg" },
    { name: "Ван пис", url: "/Ванпис.html", img: "https://static.hdrezka.ac/i/2025/4/8/i8c82dbde70b0vc74b27o.jpg" },
    { name: "Гримм", url: "/Гримм.html", img: "https://i.postimg.cc/63nRyPv5/image.png" },
    { name: "Бумажный дом", url: "/Бумажный дом.html", img: "https://i.postimg.cc/QMpYrfdb/image.png" },
    { name: "Железный человек", url: "/Железный человек.html", img: "https://i.postimg.cc/k4ZB7v4c/image.png" },
    { name: "Мстители", url: "/Мстители.html", img: "https://static.hdrezka.ac/i/2013/7/5/qaddad3563483cb59g80d.jpg" },
    { name: "Наруто", url: "/Наруто.html", img: "https://static.yani.tv/posters/full/1636691890.jpg" },
    { name: "Первому игроку приготовиться", url: "/Первому игроку.html", img: "https://i.postimg.cc/8zmVV2mr/image.png" },
];

searchInput.addEventListener('input', () => {
    const query = searchInput.value.toLowerCase();
    suggestionsList.innerHTML = '';

    if (!query) return;

    const matches = titles.filter(a => a.name.toLowerCase().includes(query));

    matches.forEach(match => {
        const li = document.createElement('li');
        li.classList.add('suggestion-item');

        li.innerHTML = `
            <img src="${match.img}" alt="${match.name}">
            <span>${match.name}</span>
        `;

        li.addEventListener('click', () => {
            window.location.href = match.url; // переход в той же вкладке
        });

        suggestionsList.appendChild(li);
    });
});
