const wrapper = document.querySelector(".users-wrapper");
const loading = document.querySelector(".loading");
const seeMoreBtn = document.querySelector(".seemore");

function fetchData(endpoint, callback, closeLoading) {
  const promise = fetch(`https://dummyjson.com${endpoint}`);
  promise
    .then((response) => {
      if (!response.ok) {
        throw new Error("something went wrong");
      }
      return response.json();
    })
    .then((res) => callback(res))
    .catch((err) => console.log(err))
    .finally(() => {
      closeLoading();
    });
}

fetchData("/users?limit=3", createUser, closeLoading);

function closeLoading() {
  loading.style.display = "none";
}

function createUser(data) {
  data?.users?.forEach((item) => {
    const cardEl = document.createElement("div");
    cardEl.className = "users-card";

    cardEl.innerHTML = `
      <div class="users-card__image">
        <img src="${item.image}" alt="${item.firstName} ${item.lastName}" />
      </div>
      <div class="user-card__body">
        <h3>${item.firstName} ${item.lastName}</h3>
        <p>Email: ${item.email}</p>
        <p>Age: ${item.age}</p>
      </div>
    `;
    wrapper.appendChild(cardEl);
  });
}

let offset = 0;

function seeMore() {
  offset++;
  loading.style.display = "flex";
  fetchData(`/users?limit=3&skip=${offset * 4}`, createUser, closeLoading);
}

seeMoreBtn.addEventListener("click", seeMore);

// --------------------------------------------------------------------------

const hamburger = document.querySelector(".navbar__hamburger");
const menu = document.querySelector(".navbar__menu");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("active");
});
