const formEl = document.getElementById("postForm");
const contentEl = document.getElementById("postContent");
const feedEl = document.getElementById("feed");
const statusEl = document.getElementById("status");

function formatTime(value) {
  const normalized = value.includes(" ") ? value.replace(" ", "T") + "Z" : value;
  const date = new Date(normalized);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString();
}

function renderPosts(posts) {
  feedEl.innerHTML = "";
  if (!posts.length) {
    feedEl.innerHTML =
      '<p class="rounded-xl border border-dashed border-slate-300 p-4 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">No posts yet.</p>';
    return;
  }

  posts.forEach((post) => {
    const card = document.createElement("article");
    card.className =
      "rounded-xl border border-slate-200 bg-white p-4 shadow-sm dark:border-slate-800 dark:bg-slate-900";
    card.innerHTML = `
      <div class="flex items-center justify-between">
        <p class="text-xs text-slate-500 dark:text-slate-400">${formatTime(post.created_at)}</p>
        <div class="flex gap-2">
          <button data-like="${post.id}" class="rounded border border-slate-300 px-2 py-1 text-xs dark:border-slate-700">
            Like (${post.likes})
          </button>
          <button data-edit="${post.id}" data-content="${encodeURIComponent(
            post.content
          )}" class="rounded border border-amber-300 px-2 py-1 text-xs text-amber-700 dark:border-amber-700 dark:text-amber-300">
            Edit
          </button>
          <button data-delete="${post.id}" class="rounded border border-red-300 px-2 py-1 text-xs text-red-600 dark:border-red-700">
            Delete
          </button>
        </div>
      </div>
      <p class="mt-2 text-sm">${post.content}</p>
    `;
    feedEl.appendChild(card);
  });
}

async function loadPosts() {
  const res = await fetch("/api/posts");
  const data = await res.json();
  if (!res.ok) {
    statusEl.textContent = data.error ?? "Failed to load posts.";
    return;
  }
  statusEl.textContent = "";
  renderPosts(data.posts ?? []);
}

formEl.addEventListener("submit", async (event) => {
  event.preventDefault();
  const content = contentEl.value.trim();
  const res = await fetch("/api/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ content }),
  });
  const data = await res.json();
  if (!res.ok) {
    statusEl.textContent = data.error ?? "Failed to create post.";
    return;
  }
  contentEl.value = "";
  statusEl.textContent = "";
  loadPosts();
});

feedEl.addEventListener("click", async (event) => {
  const likeId = event.target.dataset.like;
  const deleteId = event.target.dataset.delete;
  const editId = event.target.dataset.edit;

  if (likeId) {
    await fetch(`/api/posts/${likeId}/like`, { method: "POST" });
    loadPosts();
    return;
  }

  if (deleteId) {
    await fetch(`/api/posts/${deleteId}`, { method: "DELETE" });
    loadPosts();
    return;
  }

  if (editId) {
    const previousContent = decodeURIComponent(event.target.dataset.content ?? "");
    const nextContent = prompt("Edit post content:", previousContent);
    if (nextContent === null) return;
    const res = await fetch(`/api/posts/${editId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: nextContent }),
    });
    const data = await res.json();
    if (!res.ok) {
      statusEl.textContent = data.error ?? "Failed to edit post.";
      return;
    }
    statusEl.textContent = "";
    loadPosts();
  }
});

loadPosts();
