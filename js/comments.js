const wrapper = document.querySelector(".comments-wrapper");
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

fetchData("/comments?limit=6", createComments, closeLoading);

function closeLoading() {
  loading.style.display = "none";
}

function createComments(data) {
  data?.comments?.forEach((item) => {
    const cardEl = document.createElement("div");
    cardEl.className = "comments-card";

    cardEl.innerHTML = `
      <div class="comments-card__body">
        <h4>${item.user.username}</h4>
        <p>${item.body}</p>
      </div>
    `;
    wrapper.appendChild(cardEl);
  });
}

let offset = 0;

function seeMore() {
  offset++;
  loading.style.display = "flex";
  fetchData(
    `/comments?limit=6&skip=${offset * 4}`,
    createComments,
    closeLoading
  );
}

seeMoreBtn.addEventListener("click", seeMore);

// --------------------------------------------------------------------------

const hamburger = document.querySelector(".navbar__hamburger");
const menu = document.querySelector(".navbar__menu");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("active");
});
