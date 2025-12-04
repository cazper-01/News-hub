/* ============================================
   ADMIN PANEL SCRIPTS
   Handles post creation, editing, deletion
   ============================================ */

/**
 * Initializes admin panel on page load
 * Checks authentication and sets up event listeners
 */
function initializeAdminPanel() {
  // Check if admin is logged in
  if (!checkAdminAccessWithUI()) {
    return;
  }

  // Load and display existing posts
  loadPostsTable();

  // Set up form submission
  const form = document.getElementById('publish-form');
  if (form) {
    form.addEventListener('submit', handlePublishPost);
  }

  // Set up logout button
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', handleLogout);
  }

  // Listen for posts updates from other tabs/windows
  window.addEventListener('storage', function(e) {
    if (e.key === POSTS_STORAGE_KEY) {
      loadPostsTable();
    }
  });
}

/**
 * Handles publishing a new post or updating existing one
 * @param {Event} e - Form submit event
 */
function handlePublishPost(e) {
  e.preventDefault();

  const editingPostId = document.getElementById('publish-form').dataset.editingId;
  
  const post = {
    id: editingPostId ? parseInt(editingPostId) : Date.now(),
    title: document.getElementById('post-title').value.trim(),
    category: document.getElementById('post-category').value,
    image: document.getElementById('post-image').value.trim(),
    description: document.getElementById('post-description').value.trim(),
    content: document.getElementById('post-content').value.trim(),
    date: new Date().toISOString().split('T')[0]
  };

  // Validation
  if (!post.title || !post.category || !post.image || !post.description || !post.content) {
    showAlert('Please fill in all fields.', 'error');
    return;
  }

  // Get all posts
  let posts = getAllPosts();

  if (editingPostId) {
    // Update existing post
    const index = posts.findIndex(p => p.id === parseInt(editingPostId));
    if (index !== -1) {
      posts[index] = post;
      showAlert('Post updated successfully!', 'success');
    }
  } else {
    // Add new post
    posts.unshift(post);
    showAlert('Post published successfully!', 'success');
  }

  // Save to LocalStorage
  localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));

  // Reset form
  document.getElementById('publish-form').reset();
  document.getElementById('publish-form').dataset.editingId = '';
  document.querySelector('button[type="submit"]').textContent = 'Publish Post';

  // Reload posts table
  loadPostsTable();
}

/**
 * Loads and displays all posts in the admin table
 */
function loadPostsTable() {
  const postsTable = document.getElementById('posts-table-body');
  if (!postsTable) return;

  const posts = getAllPosts();

  if (posts.length === 0) {
    postsTable.innerHTML = '<tr><td colspan="5" style="text-align: center; padding: 2rem;">No posts yet.</td></tr>';
    return;
  }

  postsTable.innerHTML = posts.map(post => `
    <tr>
      <td>${post.title}</td>
      <td>${post.category}</td>
      <td>${formatDate(post.date)}</td>
      <td>${post.description.substring(0, 50)}...</td>
      <td>
        <div class="action-buttons">
          <button class="btn btn-edit" onclick="editPost(${post.id})">Edit</button>
          <button class="btn btn-danger" onclick="deletePost(${post.id})">Delete</button>
        </div>
      </td>
    </tr>
  `).join('');
}

/**
 * Loads a post into the form for editing
 * @param {number} postId - ID of post to edit
 */
function editPost(postId) {
  const posts = getAllPosts();
  const post = posts.find(p => p.id === postId);

  if (!post) {
    showAlert('Post not found.', 'error');
    return;
  }

  // Fill form with post data
  document.getElementById('post-title').value = post.title;
  document.getElementById('post-category').value = post.category;
  document.getElementById('post-image').value = post.image;
  document.getElementById('post-description').value = post.description;
  document.getElementById('post-content').value = post.content;

  // Mark form as editing
  document.getElementById('publish-form').dataset.editingId = postId;
  document.querySelector('button[type="submit"]').textContent = 'Update Post';

  // Scroll to form
  document.getElementById('publish-form').scrollIntoView({ behavior: 'smooth' });

  showAlert('Editing post. Click "Update Post" to save changes.', 'warning');
}

/**
 * Deletes a post after confirmation
 * @param {number} postId - ID of post to delete
 */
function deletePost(postId) {
  if (!confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
    return;
  }

  let posts = getAllPosts();
  posts = posts.filter(p => p.id !== postId);

  // Save to LocalStorage
  localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(posts));

  showAlert('Post deleted successfully!', 'success');
  loadPostsTable();
}

/**
 * Handles admin logout
 */
function handleLogout() {
  if (confirm('Are you sure you want to log out?')) {
    adminLogout();
    window.location.href = 'index.html';
  }
}

/**
 * Shows alert message to admin
 * @param {string} message - Message to display
 * @param {string} type - Alert type: 'success', 'error', or 'warning'
 */
function showAlert(message, type) {
  // Remove existing alerts
  const existingAlerts = document.querySelectorAll('.alert');
  existingAlerts.forEach(alert => alert.remove());

  const alertDiv = document.createElement('div');
  alertDiv.className = `alert alert-${type}`;
  alertDiv.textContent = message;

  const form = document.getElementById('publish-form');
  if (form) {
    form.parentNode.insertBefore(alertDiv, form);
  }

  // Auto-remove after 5 seconds
  setTimeout(() => {
    alertDiv.remove();
  }, 5000);
}

/**
 * Cancels editing and resets form
 */
function cancelEdit() {
  document.getElementById('publish-form').reset();
  document.getElementById('publish-form').dataset.editingId = '';
  document.querySelector('button[type="submit"]').textContent = 'Publish Post';
}

// Initialize on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeAdminPanel);
} else {
  initializeAdminPanel();
}
