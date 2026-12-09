fetch ("./json/program.json")
  .then(response => response.json())
  .then(({ program, people }) => {
    document.title = program.title;
    document.querySelector("#program-title").textContent = program.title;
    document.querySelector("#program-description").textContent = program.description;
    document.querySelector("#program-details").textContent = program.details;
    document.querySelector("#programUrl").href = program.programUrl;
    document.querySelector("#people-list").innerHTML = people
      .map(person => `
        <div class="col-12 col-sm-6 col-lg-4 d-flex">
          <div class="card w-100 h-100">
            <img src="${person.photo}" class="card-img-top people" alt="${person.alt}">
            <div class="card-body d-flex flex-column">
              <p class="card-subtitle text-secondary">${person.role}</p>
              <h6 class="card-title">${person.name}</h6>
              <p class="card-text">${person.note}</p>
              <a href="mailto:${person.email}">${person.email}</a>
              ${person.role === "Студент программы" ? `
              <a href="${person.kr1Url}" target="_blank"><br>Контрольная 1</a>
              <a href="${person.kr2Url}" target="_blank"><br>Контрольная 2</a>
               ` : `
              <a href="${person.siteUrl}" target="_blank"><br>Ссылка на страницу</a>`}
              
            </div>
          </div>
        </div>
      `)
      .join("");
  })
  .catch(error => console.error("Не удалось загрузить данные программы:", error));