let posts = [];

// Load from localStorage
function loadPosts() {
  const stored = localStorage.getItem("frontend_blog_posts");
  if (stored) {
    posts = JSON.parse(stored);
  } else {
    // I have created some example posts
    posts = [
      {
        id: "1",
        title: "Welcome to your blog!",
        content:
          "This is a fully frontend blog app. You can add, edit and delete posts. Everything stays in your browser.",
        createdAt: new Date().toISOString(),
      },
      {
        id: "2",
        title: "Responsive & beginner friendly",
        content:
          "No backend, no complex setup. Just open the file and start writing. Dark/Light? It’s clean and modern.",
        createdAt: new Date().toISOString(),
      },
    ];
    saveToLocal();
  }
  renderAllPosts();
}

function saveToLocal() {
  localStorage.setItem("frontend_blog_posts", JSON.stringify(posts));
}

//
// Below function is used to generate a random id
function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 6);
}

// RENDER POSTS (ALL POSTS PAGE)
function renderAllPosts() {
  const container = document.getElementById("postsContainer");
  if (!posts.length) {
    container.innerHTML = `<div class="empty-message">📭 No posts yet. Click "New Post" to create one!</div>`;
    return;
  }

  // sort by newest first
  const sorted = [...posts].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );
  container.innerHTML = "";
  sorted.forEach((post) => {
    const card = document.createElement("div");
    card.className = "post-card";
    const dateStr = new Date(post.createdAt).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
    card.innerHTML = `
    <div class="post-title">${escapeHtml(post.title)}</div>
    <div class="post-meta">📅 ${dateStr}</div>
    <div class="post-content">${escapeHtml(post.content)}</div>
    <div class="card-actions">
      <button class="btn-edit" data-id="${post.id}">✏️ Edit</button>
      <button class="btn-delete" data-id="${post.id}">🗑️ Delete</button>
    </div>
  `;
    // attach events
    const editBtn = card.querySelector(".btn-edit");
    const deleteBtn = card.querySelector(".btn-delete");
    editBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      openEditForm(post.id);
    });
    deleteBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      deletePostById(post.id);
    });
    container.appendChild(card);
  });
}

// Escape HTML to avoid injection, AI give me hint of this type of attack so I search it and apply the solution
function escapeHtml(str) {
  if (!str) return "";
  return str
    .replace(/[&<>]/g, function (m) {
      if (m === "&") return "&amp;";
      if (m === "<") return "&lt;";
      if (m === ">") return "&gt;";
      return m;
    })
    .replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, function (c) {
      return c;
    });
}

// ---------- CRUD ----------
function addPost(title, content) {
  if (!title.trim() || !content.trim()) {
    alert("Please fill both title and content");
    return false;
  }
  const newPost = {
    id: generateId(),
    title: title.trim(),
    content: content.trim(),
    createdAt: new Date().toISOString(),
  };
  posts.unshift(newPost); // add to beginning
  saveToLocal();
  renderAllPosts();
  return true;
}

function updatePost(id, newTitle, newContent) {
  const index = posts.findIndex((p) => p.id === id);
  if (index !== -1) {
    posts[index].title = newTitle.trim();
    posts[index].content = newContent.trim();
    // keep original createdAt, but we could also add updatedAt field if needed
    saveToLocal();
    renderAllPosts();
    return true;
  }
  return false;
}

function deletePostById(id) {
  if (confirm("Are you sure you want to delete this post?")) {
    posts = posts.filter((p) => p.id !== id);
    saveToLocal();
    renderAllPosts();
    // If currently editing this post, reset form
    const editIdField = document.getElementById("editId");
    if (editIdField.value === id) {
      resetFormToNew();
    }
  }
}

// ---------- UI PAGE SWITCHING ----------
function showPage(pageId) {
  document.querySelectorAll(".page").forEach((page) => {
    page.classList.remove("active-page");
  });
  document.getElementById(pageId).classList.add("active-page");

  // update active nav style
  const navBtns = document.querySelectorAll(".nav-btn");
  navBtns.forEach((btn) => {
    const pageAttr = btn.getAttribute("data-page");
    if (
      (pageId === "allPostsPage" && pageAttr === "allPosts") ||
      (pageId === "newPostPage" && pageAttr === "newPost")
    ) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

// ---------- EDIT FORM LOGIC ----------
function openEditForm(postId) {
  const post = posts.find((p) => p.id === postId);
  if (!post) return;
  document.getElementById("postTitle").value = post.title;
  document.getElementById("postContent").value = post.content;
  document.getElementById("editId").value = post.id;
  document.getElementById("formTitle").innerHTML = "✏️ Edit Post";
  const cancelBtn = document.getElementById("cancelEditBtn");
  cancelBtn.style.display = "block";
  // Show newPostPage
  showPage("newPostPage");
}

function resetFormToNew() {
  document.getElementById("postTitle").value = "";
  document.getElementById("postContent").value = "";
  document.getElementById("editId").value = "";
  document.getElementById("formTitle").innerHTML = "➕ Create new post";
  const cancelBtn = document.getElementById("cancelEditBtn");
  cancelBtn.style.display = "none";
}

// Save handler (create or update)
function handleSavePost() {
  const title = document.getElementById("postTitle").value;
  const content = document.getElementById("postContent").value;
  const editId = document.getElementById("editId").value;

  if (!title.trim() || !content.trim()) {
    alert("Title and content cannot be empty");
    return;
  }

  if (editId) {
    // update existing
    updatePost(editId, title, content);
    resetFormToNew();
    showPage("allPostsPage");
  } else {
    // create new
    addPost(title, content);
    resetFormToNew();
    showPage("allPostsPage");
  }
}

function cancelEdit() {
  resetFormToNew();
  showPage("allPostsPage");
}

// ---------- EVENT LISTENERS & INIT ----------
document.addEventListener("DOMContentLoaded", () => {
  loadPosts();

  // navigation
  const navButtons = document.querySelectorAll(".nav-btn");
  navButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const targetPage = btn.getAttribute("data-page");
      if (targetPage === "allPosts") {
        showPage("allPostsPage");
      } else if (targetPage === "newPost") {
        resetFormToNew(); // fresh new post form
        showPage("newPostPage");
      }
    });
  });

  const saveBtn = document.getElementById("savePostBtn");
  saveBtn.addEventListener("click", handleSavePost);

  const cancelEditBtn = document.getElementById("cancelEditBtn");
  cancelEditBtn.addEventListener("click", cancelEdit);
});
