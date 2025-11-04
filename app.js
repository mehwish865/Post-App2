
let firstName, lastName;
const profilePhotoImg = document.getElementById("profilePhotoImg");
const profilePhotoInput = document.getElementById("profilePhotoInput");
const signUpForm = document.getElementById("signUpForm");
const signUpFormContainer = document.getElementById("signUpFormContainer");
const postApp = document.getElementById("postApp");

profilePhotoImg.onclick = () => profilePhotoInput.click();

profilePhotoInput.onchange = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = () => (profilePhotoImg.src = reader.result);
  reader.readAsDataURL(file);
};
///sign up//
signUpForm.onsubmit = (e) => {
  e.preventDefault();

  firstName = document.getElementById("inputFirstName").value;
  lastName = document.getElementById("inputLastName").value;

  Swal.fire({
    position: "top-end",
    icon: "success",
    title: "Account created successfully!",
    showConfirmButton: false,
    timer: 1500,
  });

  signUpForm.reset();
  signUpFormContainer.classList.add("hidden");
  postApp.classList.remove("hidden");
};

//Create Post //
let backgroundImg = "";

function post() {
  const title = document.getElementById("title");
  const description = document.getElementById("description");
  const postContainer = document.getElementById("post");

  const titleText = title.value.trim();
  const descText = description.value.trim();
  const currentTime = new Date().toLocaleTimeString();

  if (titleText && descText) {
    const newPost = `
      <div class="card p-2 mb-2">
        <div class="card-header d-flex">
          <img class="profile-photo" src="${profilePhotoImg.src}" />
          <div class="name-time d-flex flex-column">
            ${firstName} ${lastName}
            <div class="time">${currentTime}</div>
          </div>
        </div>
        <div class="card-body" style="background-image: url(${backgroundImg})">
          <blockquote class="blockquote mb-0">
            <p>${titleText}</p>
            <footer class="blockquote-footer">${descText}</footer>
          </blockquote>
        </div>
        <div class="card-footer d-flex justify-content-end">
          <button type="button" onclick="editPost(this)" class="btn editBtn">Edit</button>
          <button type="button" onclick="deletePost(this)" class="btn btn-danger deleteBtn">Delete</button>
        </div>
      </div>
    `;

    postContainer.innerHTML += newPost;
    title.value = "";
    description.value = "";
  } else {
    Swal.fire({
      title: "Empty Post",
      text: "Can't publish post without Title or Description",
      icon: "question",
    });
  }
}

//  Select Background Image //
function selectImg(src) {
  backgroundImg = src;

  const allImgs = document.querySelectorAll(".bg-img");
  allImgs.forEach((img) => img.classList.remove("selectedImg"));

  event.target.classList.add("selectedImg");
}

//  Delete Post //
function deletePost(btn) {
  btn.closest(".card").remove();
}

// Edit Post //
function editPost(btn) {
  const card = btn.closest(".card");
  const title = card.querySelector(".card-body p").innerText;
  const desc = card.querySelector(".blockquote-footer").innerText;

  document.getElementById("title").value = title;
  document.getElementById("description").value = desc;

  card.remove();
}
