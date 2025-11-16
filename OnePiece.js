
window.onload = init;
const BASE_URL = 'http://localhost:3000';

function init() {

    // Вывод года в футторе
    document.getElementById('year').textContent = new Date().getFullYear();

    generateCards();

    // Отображение карусели в цикле
    generateCarusel();
}

function openModal(button) {
    let contactModal = new bootstrap.Modal(document.getElementById('contactModal'));
    let NameText = document.getElementById('ModalTitle');
    NameText.textContent = button.getAttribute("PersName");
    let AboutText = document.getElementById('ModalFirmLabel');
    AboutText.textContent = button.getAttribute("about");
    contactModal.show();
}

async function generateCards() {
  let res = await fetch(BASE_URL+"/cards");
  let cards = await res.json();

  let htmlToInsert = '';
  for (let i = 0; i < 10; i++) {
        let card = cards[i];
        console.log(card);
        htmlToInsert += `<div class="col-md-4">
                    <div class="card h-100 text-center">
                        <img onclick="openModal(this)" src="${card.src}" class="card-img-top" alt="..." PersName="${card.PersName}" about="${card.about}">
                        <div class="card-body">
                            <h5 class="card-title">${card.PersName}</h5>
                        </div>
                    </div>
                </div>`;
    }
    document.getElementById('divCards').innerHTML = htmlToInsert;
}

function generateCarusel() {
    let htmlToInsert = '';
    let htmlToInsert1 = '';
    let activ = '';
    for (let i = 0; i < 51; i++) {
        htmlToInsert += `<button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="${i}" class="active" aria-current="true" aria-label="Slide 1"></button>`;
        if (i == 0)
            active = 'active';
        else
            active = '';
        htmlToInsert1 += `<div class="carousel-item ${active}"> <img src="img/${i + 1}.png" class="d-block w-100" alt="..."> </div>`
    }
    document.getElementById('CaruselButtons').innerHTML = htmlToInsert;
    document.getElementById('CaruselImg').innerHTML = htmlToInsert1;
}
