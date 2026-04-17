const posts = [
  {
    id: 1,
    content: "Welcome to MiniBook! Build the API to make this feed interactive.",
    likes: 2,
    created_at: new Date().toISOString(),
  },
];
let nextPostId = 2;

export function getAllPosts() {
  return [...posts].sort((a, b) => b.created_at.localeCompare(a.created_at) || b.id - a.id);
}

export function createPost(content) {
  posts.push({
    id: nextPostId++,
    content,
    likes: 0,
    created_at: new Date().toISOString(),
  });
}

export function likePost(postId) {
  const post = posts.find((item) => item.id === postId);
  if (!post) return 0;
  post.likes += 1;
  return 1;
}

export function deletePost(postId) {
  const index = posts.findIndex((item) => item.id === postId);
  if (index === -1) return 0;
  posts.splice(index, 1);
  return 1;
}

export function updatePost(postId, content) {
  const post = posts.find((item) => item.id === postId);
  if (!post) return 0;
  post.content = content;
  return 1;
}
