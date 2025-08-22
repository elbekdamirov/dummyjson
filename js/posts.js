const wrapper = document.querySelector(".post-wrapper");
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

fetchData("/posts?limit=6", createPosts, closeLoading);

function closeLoading() {
  loading.style.display = "none";
}

function createPosts(data) {
  data?.posts?.forEach((item) => {
    const cardEl = document.createElement("div");
    cardEl.className = "post-card";

    cardEl.innerHTML = `

        <div>
            <h3>${item.title}</h3>
            <p>${item.body}</p>
        </div>
        <div>
            <p><b>Tags:</b> ${item.tags.join(", ")}</p>
            <p><b>Reactions:</b> 👍 ${item.reactions.likes} | 👎 ${
      item.reactions.dislikes
    }</p>
        </div>
    `;
    wrapper.appendChild(cardEl);
  });
}

let offset = 0;

function seeMore() {
  offset++;
  loading.style.display = "flex";
  fetchData(`/posts?limit=6&skip=${offset * 4}`, createPosts, closeLoading);
}

seeMoreBtn.addEventListener("click", seeMore);

// --------------------------------------------------------------------------

const hamburger = document.querySelector(".navbar__hamburger");
const menu = document.querySelector(".navbar__menu");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("active");
});
