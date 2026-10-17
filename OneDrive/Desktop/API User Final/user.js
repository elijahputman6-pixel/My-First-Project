const postListEl = document.querySelector(".post-list");

async function onSearchChange(event) {
    const userId = event.target.value;
    const posts = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
    const postsData = await posts.json();

    postListEl.innerHTML = "";
    postsData.map(post => {
        postListEl.innerHTML += `
            <div class="post-card">
                <div class="post-card__container">
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                </div>
            </div>
        `;
    }).join('');
}

async function main() {
    const userId = localStorage.getItem("selectedUserId");
    const posts = await fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`);
    const postsData = await posts.json();
    console.log(postsData);

    postListEl.innerHTML = "";
    postsData.map(post => {
        postListEl.innerHTML += `
            <div class="post-card">
                <div class="post-card__container">
                    <h3>${post.title}</h3>
                    <p>${post.body}</p>
                </div>
            </div>
        `;
    }).join('');
}

main();