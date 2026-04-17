const postDetailEl = document.getElementById("postDetail");
const userBadge = document.getElementById("userBadge");

function parsePostId() {
  const m = window.location.pathname.match(/^\/posts\/(\d+)$/);
  return m ? Number(m[1]) : NaN;
}

function formatTime(value) {
  const date = new Date(value.replace(" ", "T") + "Z");
  return date.toLocaleString();
}

function getAvatarUrl(avatarUrl) {
  if (avatarUrl) return avatarUrl;
  return `data:image/svg+xml,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 40 40"><circle cx="20" cy="20" r="20" fill="#94a3b8"/><text x="20" y="28" font-family="Arial" font-size="20" fill="white" text-anchor="middle">?</text></svg>'
  )}`;
}

async function deletePost(postId) {
  if (!confirm("Are you sure you want to delete this post?")) return;
  const res = await fetch(`/api/posts/${postId}`, {
    method: "DELETE",
    credentials: "include",
  });
  if (res.ok) {
    window.location.href = "/";
  } else {
    alert("Failed to delete post");
  }
}

function renderUserBadge(user) {
  if (!user) {
    userBadge.innerHTML = `
      <a href="/sign-in" class="text-sm text-blue-600 hover:underline">Sign in</a>
    `;
    return;
  }
  userBadge.innerHTML = `
    <a href="/profile" class="text-sm text-slate-600 hover:underline dark:text-slate-300">
      <i class="fas fa-user mr-1"></i>${user.username}
    </a>
  `;
}

function renderPost(post, currentUser) {
  const canDelete = currentUser && post.authorId === currentUser.id;
  postDetailEl.innerHTML = `
    <div
      class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
    >
      <div class="flex items-center justify-between">
        <div class="flex items-center gap-3">
          <img
            src="${getAvatarUrl(post.authorAvatar)}"
            alt="${escapeHtml(post.author)}"
            class="h-12 w-12 rounded-full border-2 border-slate-200 object-cover dark:border-slate-700"
          />
          <div>
            <p class="font-semibold">${escapeHtml(post.author)}</p>
            <p class="text-xs text-slate-500 dark:text-slate-400">${formatTime(post.createdAt)}</p>
            ${
              post.parentId
                ? `<p class="mt-1 text-xs text-slate-400">Reply · parent #${post.parentId}</p>`
                : ""
            }
          </div>
        </div>
        <div class="flex items-center gap-2">
          ${
            canDelete
              ? `
            <button
              onclick="deletePost(${post.id})"
              class="rounded-full p-2 text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-900/20"
              type="button"
              title="Delete post"
            >
              <i class="fas fa-trash text-xs"></i>
            </button>
          `
              : ""
          }
          <form action="/api/posts/${post.id}/like" method="post" class="inline">
            <button
              type="submit"
              class="rounded-full border border-slate-200 px-3 py-1 text-xs ${
                post.likedByMe ? "bg-blue-50 text-blue-700 dark:bg-blue-900/30" : ""
              } dark:border-slate-700"
            >
              👍 ${post.likes}
            </button>
          </form>
        </div>
      </div>
      <p class="mt-4 text-sm leading-relaxed whitespace-pre-wrap">${escapeHtml(post.content)}</p>
    </div>
  `;
}

function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function renderError(message) {
  postDetailEl.innerHTML = `
    <div class="rounded-2xl border border-red-200 bg-red-50 p-6 text-sm text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-200">
      ${escapeHtml(message)}
    </div>
  `;
}

async function load() {
  const id = parsePostId();
  if (!Number.isFinite(id) || id < 1) {
    renderError("Invalid post link.");
    return;
  }

  const [meRes, postRes] = await Promise.all([
    fetch("/api/me", { credentials: "include" }),
    fetch(`/api/posts/${id}`, { credentials: "include" }),
  ]);

  const meData = await meRes.json();
  renderUserBadge(meData.user);

  if (postRes.status === 401) {
    window.location.href = "/sign-in";
    return;
  }
  if (postRes.status === 404) {
    renderError("No post with that id.");
    return;
  }
  if (!postRes.ok) {
    renderError("Could not load this post.");
    return;
  }

  const { post } = await postRes.json();
  renderPost(post, meData.user);
}

window.deletePost = deletePost;

load();
