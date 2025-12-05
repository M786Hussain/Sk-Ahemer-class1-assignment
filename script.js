// ---------- LocalStorage Helper ----------
function saveToLocalStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

function loadFromLocalStorage(key) {
    return JSON.parse(localStorage.getItem(key)) || [];
}


let users = loadFromLocalStorage("users");
let posts = loadFromLocalStorage("posts");
let loggedInUser = localStorage.getItem("loggedInUser");

function showSignup() {
    document.getElementById("signupPage").classList.remove("hidden");
    document.getElementById("loginPage").classList.add("hidden");
}

function showLogin() {
    document.getElementById("loginPage").classList.remove("hidden");
    document.getElementById("signupPage").classList.add("hidden");
}

function showDashboard() {
    document.getElementById("signupPage").classList.add("hidden");
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("dashboardPage").classList.remove("hidden");

    document.getElementById("currentUser").innerText = loggedInUser;
    renderPosts();
}


function handleSignup() {
    let username = document.getElementById("signupUsername").value;
    let password = document.getElementById("signupPassword").value;

    let exists = users.some(u => u.username === username);

    if (exists) {
        document.getElementById("signupError").innerText = "Username already exists!";
        return;
    }

    if (!username || !password) {
        document.getElementById("signupError").innerText = "All fields required!";
        return;
    }

    users.push({ username, password });
    saveToLocalStorage("users", users);

    alert("Signup successful. Please login.");
    showLogin();
}


function handleLogin() {
    let username = document.getElementById("loginUsername").value;
    let password = document.getElementById("loginPassword").value;

    let user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        document.getElementById("loginError").innerText = "Incorrect username or password!";
        return;
    }

    loggedInUser = username;
    localStorage.setItem("loggedInUser", loggedInUser);

    showDashboard();
}


function logout() {
    localStorage.removeItem("loggedInUser");
    location.reload();
}


function createPost() {
    let title = document.getElementById("postTitle").value;
    let content = document.getElementById("postContent").value;

    if (!title || !content) {
        alert("Please fill all fields!");
        return;
    }

    let post = {
        id: Date.now(),
        title,
        content,
        author: loggedInUser,
        timestamp: new Date().toLocaleString()
    };

    posts.push(post);
    saveToLocalStorage("posts", posts);
    renderPosts();
}


function deletePost(id) {
    posts = posts.filter(p => p.id !== id);
    saveToLocalStorage("posts", posts);
    renderPosts();
}


function renderPosts() {
    let container = document.getElementById("postsContainer");
    let userPosts = posts.filter(p => p.author === loggedInUser);

    if (userPosts.length === 0) {
        container.innerHTML = "<p>No posts yet.</p>";
        return;
    }

    container.innerHTML = userPosts
        .map(
            post => `
        <div class="post">
            <h3>${post.title}</h3>
            <p>${post.content}</p>
            <small>${post.timestamp}</small>
            <button onclick="deletePost(${post.id})">Delete</button>
        </div>`
        )
        .join("");
}


if (loggedInUser) {
    showDashboard();
}
