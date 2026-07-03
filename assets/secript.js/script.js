const posts = [
{
    id: 1,
    username:"Jhone Doe",
    profile:"./assets/images/png/profile1.png",
    post:"./assets/images/png/color-img1.png",
},
{
    id: 2,
    username:"Jhone Doe",
    profile:"./assets/images/png/profile2.png",
    post:"./assets/images/png/color-img2.png",
},
{
    id: 3,
    username:"Jhone Doe",
    profile:"./assets/images/png/profile3.png",
    post:"./assets/images/png/color-img3.png",
},
{
    id: 4,
    username:"Jhone Doe",
    profile:"./assets/images/png/profile2.png",
    post:"./assets/images/png/color-img4.png",
},
];
const suggestions = [
    {
        id: 1,
        name: "Jhone doe",
        image: "./assets/images/png/profile4.png"
    },
    {
        id: 2,
        name: "Jhone doe",
        image: "./assets/images/png/profile1.png"
    },
    {
        id: 3,
        name: "Jhone doe",
        image: "./assets/images/png/profile5.png"
    },
    {
        id: 4,
        name: "Jhone doe",
        image: "./assets/images/png/profile6.png"
    },
    {
        id: 5,
        name: "Jhone doe",
        image: "./assets/images/png/profile7.png"
    },
    {
        id: 6,
        name: "Jhone doe",
        image: "./assets/images/png/peofile8.png"
    }
];

const postsContainer = document.getElementById("posts");
function toggleMenu(id){
    document
        .getElementById(`menu-${id}`)
        .classList.toggle("show");
}
postsContainer.innerHTML = posts.map(post=>`

<div class="post">

    <div class="top-menu d-flex align-items-center justify-content-between">
    <div class="top d-flex align-items-center w-100">

        <img width="48" heigth="48" src="${post.profile}">

        <h4 class="username fw-normal text-black m-0">${post.username}</h4>
        

    </div>
    <div class="three">...</div>
    <div class="menu">

            <button class="menu-btn d-flex flex-row" onclick="toggleMenu(${post.id})">
                ...
            </button>

            <div class="dropdown" id="menu-${post.id}">
                <p>Edit</p>
                <p>Delete</p>
                <p>Share</p>
            </div>

        </div>
</div>

    

   <div class="post-image d-flex justify-content-center object-fit-cover">
    <img class="post-img " src="${post.post}"></div>

    <div class="bottom d-flex align-items-center">
              <img width="24" height="24" src="./assets/images/svg/heart-icon.svg" alt="heart">
              <img width="24" height="24" src="./assets/images/svg/comment-icon.svg" alt="coment">
    
    </div>

    <form class="btn-input d-flex align-items-center">
    <input class="add-coment w-100 "
    type="text"
    placeholder="Add comment...">
    <button class="post-btn fw-normal text-blue" type="submit">Post</button>
</form>
    

</div>

`).join("");




const suggestionContainer = document.getElementById("suggestions-list");

suggestionContainer.innerHTML = suggestions.map(user => `
    <div class="user-card">

        <div class="user-info d-flex align-items-center">

            <img class="profile-images" width"48" height"48" src="${user.image}" alt="${user.name}">

            <h4 class="username2 text-black fw-normal m-0">${user.name}</h4>

        </div>

        <button class="follow">Follow</button>

    </div>
`).join("");
