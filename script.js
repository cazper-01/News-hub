/* ============================================
   HOMEPAGE & FULL ARTICLE SCRIPTS
   Handles displaying posts, filtering, and reading articles
   ============================================ */

// LocalStorage key for posts
const POSTS_STORAGE_KEY = 'newsPosts';

/**
 * Gets all posts from LocalStorage
 * @returns {Array} Array of post objects
 */
function getAllPosts() {
  const posts = localStorage.getItem(POSTS_STORAGE_KEY);
  return posts ? JSON.parse(posts) : getDefaultPosts();
}

/**
 * Default posts for initial demo (only if LocalStorage is empty)
 * @returns {Array} Array of default post objects
 */
function getDefaultPosts() {
  return [
    {
      id: 1,
      title: 'Artificial Intelligence Reshapes the Future',
      category: 'Technology',
      image: 'https://images.unsplash.com/photo-1677442d019cea3c69d63ed2c4d6db3e65d82737?w=600&h=400&fit=crop',
      description: 'Discover how AI is transforming industries and creating new opportunities for innovation.',
      content: 'Artificial Intelligence has become one of the most transformative technologies of our time. From healthcare to finance, AI is reshaping how businesses operate and how people interact with technology.\n\nThe latest developments in machine learning and deep learning have enabled computers to perform tasks that were once thought to be exclusively human domains. Natural language processing, computer vision, and autonomous systems are now being deployed in real-world applications across various industries.\n\nAs we move forward, the challenge lies not just in developing more sophisticated AI systems, but in ensuring they are used responsibly and ethically. Regulatory frameworks and guidelines are being developed to address concerns about privacy, bias, and security.',
      date: '2024-12-01'
    },
    {
      id: 2,
      title: 'Climate Change and Global Biodiversity',
      category: 'Nature',
      image: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&h=400&fit=crop',
      description: 'Understanding the impact of climate change on our planet\'s ecosystems and wildlife.',
      content: 'Climate change presents one of the most pressing challenges to global biodiversity. Rising temperatures, changing precipitation patterns, and extreme weather events are disrupting ecosystems worldwide.\n\nMany species are struggling to adapt to these rapid changes. Scientists estimate that we are losing species at a rate significantly higher than the natural background extinction rate. Coral bleaching, polar ice melt, and shifting migration patterns are visible indicators of these changes.\n\nConservation efforts and sustainable practices are critical to protecting our planet\'s biodiversity. International cooperation and individual action both play important roles in mitigating the effects of climate change.',
      date: '2024-11-28'
    },
    {
      id: 3,
      title: 'Breakthrough in Quantum Computing',
      category: 'Technology',
      image: 'https://images.unsplash.com/photo-1560633676-04071c5f467b?w=600&h=400&fit=crop',
      description: 'New developments in quantum computing promise to revolutionize computational power.',
      content: 'Quantum computing has taken a significant leap forward with recent breakthroughs in error correction and qubit stability. These advances bring us closer to achieving practical quantum advantage in solving real-world problems.\n\nUnlike classical computers that use bits (0s and 1s), quantum computers harness the power of quantum bits or "qubits," which can exist in multiple states simultaneously. This allows quantum computers to process vast amounts of information in parallel.\n\nApplications of quantum computing range from drug discovery and materials science to optimization problems in logistics and finance. As the technology matures, we can expect to see revolutionary solutions to problems that are currently intractable for classical computers.',
      date: '2024-11-25'
    },
    {
      id: 4,
      title: '5G Networks Expand Globally',
      category: 'ICT',
      image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&h=400&fit=crop',
      description: 'The rollout of 5G technology is accelerating worldwide connectivity.',
      content: 'The deployment of 5G networks is accelerating across the globe, promising faster speeds and lower latency for mobile and internet of things (IoT) applications. With speeds up to 100 times faster than 4G, 5G technology is enabling new use cases in healthcare, autonomous vehicles, and smart cities.\n\nThe infrastructure required for 5G deployment is substantial, involving the installation of new base stations and the upgrade of existing networks. Despite challenges, major telecommunications companies are investing heavily in this technology.\n\nThe implications of 5G extend beyond faster downloads. Enhanced connectivity will enable real-time applications like remote surgery, autonomous vehicle networks, and immersive virtual reality experiences that were previously not feasible.',
      date: '2024-11-22'
    }
  ];
}

/**
 * Renders news cards on the homepage
 * @param {Array} posts - Array of posts to display
 */
function renderPosts(posts) {
  const postsContainer = document.getElementById('posts-container');
  if (!postsContainer) return;

  if (posts.length === 0) {
    postsContainer.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: #666;">No posts available.</p>';
    return;
  }

  postsContainer.innerHTML = posts.map(post => `
    <div class="news-card" onclick="viewFullArticle(${post.id})">
      <img src="${post.image}" alt="${post.title}" class="card-image" onerror="this.src='https://via.placeholder.com/600x400?text=No+Image'">
      <div class="card-content">
        <span class="card-category">${post.category}</span>
        <h2 class="card-title">${post.title}</h2>
        <p class="card-description">${post.description}</p>
        <span class="card-date">${formatDate(post.date)}</span>
      </div>
    </div>
  `).join('');
}

/**
 * Filters posts by category
 * @param {string} category - Category to filter by (or 'all' for no filter)
 */
function filterByCategory(category) {
  const allPosts = getAllPosts();
  const filtered = category === 'all' ? allPosts : allPosts.filter(post => post.category === category);
  
  // Update active filter button
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.category === category) {
      btn.classList.add('active');
    }
  });

  renderPosts(filtered);
}

/**
 * Stores post in LocalStorage when visited
 * Redirects to full article page
 * @param {number} postId - ID of the post to view
 */
function viewFullArticle(postId) {
  localStorage.setItem('currentPostId', postId);
  window.location.href = 'fullarticle.html';
}

/**
 * Loads and displays a single full article
 */
function loadFullArticle() {
  const postId = parseInt(localStorage.getItem('currentPostId'));
  const posts = getAllPosts();
  const post = posts.find(p => p.id === postId);

  if (!post) {
    document.querySelector('main').innerHTML = '<p>Post not found.</p>';
    return;
  }

  document.title = `${post.title} - News Website`;

  const articleContent = document.getElementById('article-content');
  articleContent.innerHTML = `
    <article class="article-header">
      <h1>${post.title}</h1>
      <div class="article-meta">
        <span class="card-category">${post.category}</span>
        <span class="article-date">${formatDate(post.date)}</span>
      </div>
    </article>
    <img src="${post.image}" alt="${post.title}" class="article-hero-image" onerror="this.src='https://via.placeholder.com/900x500?text=No+Image'">
    <div class="article-content">
      ${post.content.split('\n\n').map(para => `<p>${para}</p>`).join('')}
    </div>
  `;
}

/**
 * Formats date string to readable format
 * @param {string} dateStr - Date string (YYYY-MM-DD)
 * @returns {string} Formatted date (e.g., "December 1, 2024")
 */
function formatDate(dateStr) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateStr).toLocaleDateString('en-US', options);
}

/**
 * Initializes homepage with event listeners
 */
function initializeHomepage() {
  // Display all posts on load
  renderPosts(getAllPosts());

  // Set up filter buttons
  const filterBtns = document.querySelectorAll('.filter-btn');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      filterByCategory(this.dataset.category);
    });
  });

  // Set initial active filter
  document.querySelector('.filter-btn[data-category="all"]').classList.add('active');

  // Listen for changes to LocalStorage from admin panel
  window.addEventListener('storage', function(e) {
    if (e.key === POSTS_STORAGE_KEY) {
      renderPosts(getAllPosts());
    }
  });
}

// Initialize on page load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', function() {
    if (document.getElementById('posts-container')) {
      initializeHomepage();
    }
    if (document.getElementById('article-content')) {
      loadFullArticle();
    }
  });
} else {
  if (document.getElementById('posts-container')) {
    initializeHomepage();
  }
  if (document.getElementById('article-content')) {
    loadFullArticle();
  }
}
