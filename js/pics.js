fetch("./json/pics.json")
    .then(response => response.json())
    .then(data => {
        document.querySelector("#node_for_insert").innerHTML = data
            .map((product, index) => `
                <li style="width: 210px" class="d-flex flex-column m-1 p-1 border bg-body">

                    <img
                        style="width: 180px"
                        class="align-self-center mb-2"
                        src="${product.img}"
                        alt="${product.title}"
                    >

                    <div class="card-bottom">
                        <h6 class="card-subtitle">${product.title}</h6>

                        <p class="card-text text-muted" style="font-size: 1em;">
                            ${product.description}
                        </p>

                        <input
                            type="hidden"
                            name="vendor_code"
                            value="${product.vendor_code}"
                        >

                        <p class="card-text mb-0">
                            Ваша оценка

                            <input
                                class="w-25"
                                type="number"
                                name="f${index + 1}"
                                value="0"
                                min="0"
                                max="10"
                            >
                        </p>
                    </div>
                </li>
            `)
            .join("");
    })
    .catch(error => console.error("Не удалось загрузить каталог фотографий:", error));