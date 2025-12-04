/* ============================================
   AUTHENTICATION MODULE
   Handles login, logout, and session management
   ============================================ */

// Configuration
const ADMIN_PASSWORD = 'admin123';
const ADMIN_USERNAME = 'admin';
const SESSION_KEY = 'newsAdminSession';

/**
 * Checks if user is currently logged in as admin
 * @returns {boolean} True if admin session exists
 */
function isAdminLoggedIn() {
  const session = localStorage.getItem(SESSION_KEY);
  return session === 'true';
}

/**
 * Attempts to log in with provided credentials
 * @param {string} username - Username to validate
 * @param {string} password - Password to validate
 * @returns {boolean} True if credentials are correct
 */
function adminLogin(username, password) {
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    localStorage.setItem(SESSION_KEY, 'true');
    return true;
  }
  return false;
}

/**
 * Logs out the admin user
 */
function adminLogout() {
  localStorage.removeItem(SESSION_KEY);
}

/**
 * Redirects to login page if not authenticated
 * Used on admin pages to protect access
 */
function protectAdminPage() {
  if (!isAdminLoggedIn()) {
    window.location.href = 'admin-login.html';
  }
}

/**
 * Checks admin access and displays access denied if not logged in
 * @returns {boolean} True if admin is logged in
 */
function checkAdminAccessWithUI() {
  if (!isAdminLoggedIn()) {
    // Hide main content and show access denied
    const mainContent = document.querySelector('main') || document.querySelector('.admin-container');
    if (mainContent) {
      mainContent.innerHTML = `
        <div class="access-denied">
          <h1>Access Denied</h1>
          <p>You must be logged in as admin to access this page.</p>
          <a href="admin-login.html" class="btn btn-primary">Go to Admin Login</a>
        </div>
      `;
    }
    return false;
  }
  return true;
}
