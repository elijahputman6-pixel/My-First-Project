async function main() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const usersData = await response.json();
    const userListEl = document.querySelector(".user-list");
    console.log(usersData);
    userListEl.innerHTML = usersData.map((user) => userHTML(user)).join("");
}

main();

function showUserPosts(userId) {
    localStorage.setItem("selectedUserId", userId);
    window.location.href = `${window.location.origin}/user.html`;
}

function userHTML(user) {
    return `
        <div class="user-card" onclick="showUserPosts(${user.id})">
            <div class="user-card__container">
                <h3>${user.name}</h3>
                <p><b>Email:</b> ${user.email}</p>
                <p><b>Phone:</b> ${user.phone}</p>
                <p>
                    <b>Website:</b>
                    <a href="https://${user.website}" target="_blank" rel="noopener noreferrer">
                        ${user.website}
                    </a>
                </p>
            </div>
        </div>
    `;
};



