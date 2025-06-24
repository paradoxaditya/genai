let posts = JSON.parse(localStorage.getItem('blogPosts')) || [];

function savePosts() {
  localStorage.setItem('blogPosts', JSON.stringify(posts));
}

function renderPosts(filtered = posts) {
  const list = document.getElementById('blogList');
  list.innerHTML = '';
  filtered.slice().reverse().forEach((post, index) => {
    const col = document.createElement('div');
    col.className = 'col-md-6';
    col.innerHTML = `
      <div class="card shadow-sm post-card">
        <div class="card-body">
          <h5 class="card-title">${post.title}</h5>
          <p class="card-text">${post.content.substring(0, 100)}...</p>
          <small class="text-muted">${new Date(post.date).toLocaleString()}</small><br>
          <button class="btn btn-outline-primary btn-sm mt-2 me-1" onclick="viewPost(${posts.length - 1 - index})"><i class="fas fa-eye"></i></button>
          <button class="btn btn-outline-warning btn-sm mt-2 me-1" onclick="editPost(${posts.length - 1 - index})"><i class="fas fa-edit"></i></button>
          <button class="btn btn-outline-danger btn-sm mt-2" onclick="deletePost(${posts.length - 1 - index})"><i class="fas fa-trash"></i></button>
        </div>
      </div>`;
    list.appendChild(col);
  });
}

function addPost() {
  const title = document.getElementById('blogTitle').value.trim();
  const content = document.getElementById('blogContent').value.trim();
  if (title && content) {
    posts.push({ title, content, date: new Date().toISOString() });
    savePosts();
    renderPosts();
    document.getElementById('blogTitle').value = '';
    document.getElementById('blogContent').value = '';
  }
}

function viewPost(index) {
  const post = posts[index];
  document.getElementById('viewModalLabel').innerText = post.title;
  document.getElementById('viewModalContent').innerText = post.content;
  const modal = new bootstrap.Modal(document.getElementById('viewModal'));
  modal.show();
}

function editPost(index) {
  const post = posts[index];
  const newTitle = prompt('Edit Title:', post.title);
  const newContent = prompt('Edit Content:', post.content);
  if (newTitle && newContent) {
    posts[index] = { ...post, title: newTitle, content: newContent };
    savePosts();
    renderPosts();
  }
}

function deletePost(index) {
  if (confirm('Are you sure you want to delete this post?')) {
    posts.splice(index, 1);
    savePosts();
    renderPosts();
  }
}

function searchPosts() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const filtered = posts.filter(post => post.title.toLowerCase().includes(query));
  renderPosts(filtered);
}

renderPosts();