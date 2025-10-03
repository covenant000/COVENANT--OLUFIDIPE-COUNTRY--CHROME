const contains = document.querySelector(".country");
const nextBtn = document.querySelector("#nextBtn");
const previousBtn = document.querySelector("#previousBtn");

async function countryinfos() {
  try {
    contains.innerHTML = "<p>Loading countries...</p>";

    const res = await axios.get("https://restcountries.com/v3.1/all?fields=name,flags");
    const countries = res.data;

    contains.innerHTML = ""; // clear loading text

    for (const country of countries) {
      const box = document.createElement("div");
      box.classList.add("country-box");
      box.innerHTML = `<div class ="box"> <img src="${country.flags.png}" alt="${country.name.common} flag">
        <p>${country.name.common}</p>
      </div>`;
      contains.append(box);
    }
  } catch (err) {
    console.error("Error fetching data:", err);
    contains.innerHTML = "<p>Something went wrong!</p>";
  }
}

countryinfos();


nextBtn.addEventListener("click", () => {
    numPage += 1;
    basicShowInfo(numPage);
});

previousBtn.addEventListener("click", () => {
    if (numPage > 1) {
        numPage -= 1;
        basicShowInfo(numPage);
    }
});


