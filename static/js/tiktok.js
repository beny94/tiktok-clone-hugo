/* =========================================================
   TikTok Blog Interaction Script (State, Storage, & UX)
   ========================================================= */

// LocalStorage Keys
const STORAGE_LIKES_KEY = "petir_tiktok_likes";
const STORAGE_BOOKMARKS_KEY = "petir_tiktok_bookmarks";
const STORAGE_FOLLOWING_KEY = "petir_tiktok_following";

// Inisialisasi state dari LocalStorage
let likedPosts = JSON.parse(localStorage.getItem(STORAGE_LIKES_KEY) || "{}");
let bookmarkedPosts = JSON.parse(localStorage.getItem(STORAGE_BOOKMARKS_KEY) || "{}");
let isFollowingAuthor = JSON.parse(localStorage.getItem(STORAGE_FOLLOWING_KEY) || "false");

document.addEventListener("DOMContentLoaded", () => {
  restorePersistedState();
  initCodeCopyButtons();
});

// Otomatis tambahkan tombol Copy ke setiap code block (pre)
function initCodeCopyButtons() {
  const codeBlocks = document.querySelectorAll(".modal-text pre, .markdown-body pre");
  codeBlocks.forEach((pre) => {
    // Hindari duplikasi tombol jika sudah ada
    if (pre.querySelector(".code-copy-btn")) return;

    // Pastikan parent pre relative
    pre.style.position = "relative";

    const btn = document.createElement("button");
    btn.className = "code-copy-btn";
    btn.setAttribute("type", "button");
    btn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg> <span>Salin</span>`;

    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      
      // Ambil teks code murni tanpa nomor baris (jika ada linenos)
      const codeEl = pre.querySelector("code");
      let textToCopy = "";
      if (codeEl) {
        // Jika ada tabel linenos bawaan hugo
        const codeLines = codeEl.querySelectorAll("span > span:last-child");
        if (codeLines.length > 0) {
          textToCopy = Array.from(codeLines).map(l => l.innerText).join("\n");
        } else {
          textToCopy = codeEl.innerText;
        }
      } else {
        textToCopy = pre.innerText;
      }

      navigator.clipboard.writeText(textToCopy.trim()).then(() => {
        btn.classList.add("copied");
        btn.innerHTML = `✓ <span>Tersalin!</span>`;
        showToast("Kode berhasil disalin!");
        setTimeout(() => {
          btn.classList.remove("copied");
          btn.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg> <span>Salin</span>`;
        }, 2000);
      });
    });

    pre.appendChild(btn);
  });
}

// Restore State ke UI saat load
function restorePersistedState() {
  // Likes
  Object.keys(likedPosts).forEach((id) => {
    if (likedPosts[id]) {
      const btn = document.querySelector(`.btn-like-action[data-post-id="${id}"]`);
      if (btn) btn.classList.add("liked");
    }
  });

  // Bookmarks
  Object.keys(bookmarkedPosts).forEach((id) => {
    if (bookmarkedPosts[id]) {
      const btn = document.querySelector(`.btn-bookmark-action[data-post-id="${id}"]`);
      if (btn) btn.classList.add("bookmarked");
    }
  });

  // Following button
  if (isFollowingAuthor) {
    document.querySelectorAll(".btn-follow").forEach((btn) => {
      btn.innerText = "Mengikuti";
      btn.classList.add("following");
    });
    document.querySelectorAll(".avatar-plus").forEach((plus) => {
      plus.classList.add("hidden");
    });
  }
}

// Smooth scroll to specific post index
function scrollToPost(index) {
  const target = document.getElementById(`post-${index}`);
  if (target) {
    target.scrollIntoView({ behavior: "smooth" });
  }
}

// Toggle Like dengan LocalStorage
function toggleLike(postId, index) {
  const btn = document.querySelector(`.btn-like-action[data-post-id="${postId}"]`);
  const countSpan = document.getElementById(`like-count-${index}`);

  const isLiked = !likedPosts[postId];
  likedPosts[postId] = isLiked;
  localStorage.setItem(STORAGE_LIKES_KEY, JSON.stringify(likedPosts));

  if (isLiked) {
    btn.classList.add("liked");
    updateCounter(countSpan, 1);
    showToast("Disukai ❤️ (Tersimpan di Browser)");
  } else {
    btn.classList.remove("liked");
    updateCounter(countSpan, -1);
  }
}

// Toggle Bookmark dengan LocalStorage
function toggleBookmark(postId, title, permalink, index) {
  const btn = document.querySelector(`.btn-bookmark-action[data-post-id="${postId}"]`);
  const countSpan = document.getElementById(`bookmark-count-${index}`);

  const isSaved = !bookmarkedPosts[postId];
  if (isSaved) {
    bookmarkedPosts[postId] = { id: postId, title, permalink, date: new Date().toLocaleDateString() };
    btn.classList.add("bookmarked");
    updateCounter(countSpan, 1);
    showToast("Artikel berhasil disimpan! 🔖");
  } else {
    delete bookmarkedPosts[postId];
    btn.classList.remove("bookmarked");
    updateCounter(countSpan, -1);
    showToast("Dihapus dari simpanan.");
  }
  localStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(bookmarkedPosts));
  renderSavedBookmarksList();
}

function updateCounter(element, delta) {
  if (!element) return;
  let text = element.innerText;
  if (text.includes("k")) {
    let num = parseFloat(text.replace("k", ""));
    element.innerText = (num + (delta * 0.1)).toFixed(1) + "k";
  } else {
    let num = parseInt(text) || 0;
    element.innerText = Math.max(0, num + delta);
  }
}

// Toggle Follow
function toggleFollow(btn) {
  isFollowingAuthor = !isFollowingAuthor;
  localStorage.setItem(STORAGE_FOLLOWING_KEY, JSON.stringify(isFollowingAuthor));

  document.querySelectorAll(".btn-follow").forEach((b) => {
    if (isFollowingAuthor) {
      b.innerText = "Mengikuti";
      b.classList.add("following");
    } else {
      b.innerText = "+ Ikuti";
      b.classList.remove("following");
    }
  });

  document.querySelectorAll(".avatar-plus").forEach((plus) => {
    if (isFollowingAuthor) plus.classList.add("hidden");
    else plus.classList.remove("hidden");
  });

  if (isFollowingAuthor) {
    showToast("Berhasil mengikuti @benyputrapetir!");
  } else {
    showToast("Batal mengikuti.");
  }
}

// Render Bookmark Modal List
function renderSavedBookmarksList() {
  const container = document.getElementById("saved-bookmarks-list");
  if (!container) return;

  const keys = Object.keys(bookmarkedPosts);
  if (keys.length === 0) {
    container.innerHTML = `<div class="empty-bookmarks">Belum ada artikel yang disimpan.<br>Tekan tombol pita/bookmark di video untuk menyimpan artikel!</div>`;
    return;
  }

  let html = "";
  keys.forEach((key) => {
    const item = bookmarkedPosts[key];
    html += `
      <div class="bookmark-card-item">
        <a href="${item.permalink}" style="color: inherit; text-decoration: none; flex: 1;">
          <div style="font-weight: 700; font-size: 0.95rem; margin-bottom: 4px;">${item.title}</div>
          <div style="font-size: 0.75rem; color: rgba(255,255,255,0.5);">Disimpan: ${item.date}</div>
        </a>
        <button onclick="removeBookmark('${item.id}')" style="background:none; border:none; color:rgba(255,255,255,0.4); cursor:pointer; font-size:1.1rem; padding: 4px 8px;">✕</button>
      </div>
    `;
  });
  container.innerHTML = html;
}

function removeBookmark(id) {
  delete bookmarkedPosts[id];
  localStorage.setItem(STORAGE_BOOKMARKS_KEY, JSON.stringify(bookmarkedPosts));
  const btn = document.querySelector(`.btn-bookmark-action[data-post-id="${id}"]`);
  if (btn) btn.classList.remove("bookmarked");
  renderSavedBookmarksList();
}

// Share post / Copy URL
function sharePost(url, title) {
  const shareData = {
    title: title || "petir.biz.id",
    url: url || window.location.href,
  };

  if (navigator.share && /mobile|android|iphone/i.test(navigator.userAgent)) {
    navigator.share(shareData).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(url || window.location.href);
    showToast("Tautan artikel disalin ke clipboard! 📋");
  } else {
    showToast("URL: " + (url || window.location.href));
  }
}

// Show Toast Alert
function showToast(text) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.innerText = text;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2200);
}

// Article Modal
function openPostModal(modalId) {
  if (modalId === "modal-bookmarks") {
    renderSavedBookmarksList();
  }
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.add("active");
  }
}

function closePostModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.classList.remove("active");
  }
}

// Double click/tap for Heart Like
let lastClick = 0;
function handleCardClick(e, index) {
  if (e.target.closest("button") || e.target.closest("a") || e.target.closest(".read-more-wrapper")) return;

  const now = new Date().getTime();
  const diff = now - lastClick;
  if (diff < 350 && diff > 0) {
    triggerHeartAnimation(index);
    const postEl = document.getElementById(`post-${index}`);
    if (postEl) {
      const postId = postEl.getAttribute("data-id");
      if (postId && !likedPosts[postId]) {
        toggleLike(postId, index);
      }
    }
  }
  lastClick = now;
}

function triggerHeartAnimation(index) {
  const heart = document.getElementById(`heart-${index}`);
  if (!heart) return;
  heart.classList.remove("animate");
  void heart.offsetWidth;
  heart.classList.add("animate");
  setTimeout(() => {
    heart.classList.remove("animate");
  }, 800);
}

// Mobile Search Box Toggle
function toggleMobileSearch() {
  const overlay = document.getElementById("mobile-search-overlay");
  if (!overlay) return;
  overlay.classList.toggle("active");
  if (overlay.classList.contains("active")) {
    document.getElementById("mobile-search-input").focus();
  } else {
    handleSearch(""); // reset filter
  }
}

function quickSearch(tag) {
  const desktopInput = document.getElementById("desktop-search-input");
  const mobileInput = document.getElementById("mobile-search-input");
  if (desktopInput) desktopInput.value = tag;
  if (mobileInput) mobileInput.value = tag;

  handleSearch(tag);

  // Jika mobile search terbuka, tutup setelah memilih tag
  const overlay = document.getElementById("mobile-search-overlay");
  if (overlay && overlay.classList.contains("active")) {
    overlay.classList.remove("active");
  }
  showToast(`Menyaring: #${tag}`);
}

// Search Filter Feed Items
function handleSearch(query) {
  const q = query.toLowerCase().trim();
  const items = document.querySelectorAll(".feed-item");
  let firstMatch = null;

  items.forEach((item) => {
    const title = (item.getAttribute("data-title") || "").toLowerCase();
    const content = item.innerText.toLowerCase();

    if (!q || title.includes(q) || content.includes(q)) {
      item.style.display = "flex";
      if (!firstMatch) firstMatch = item;
    } else {
      item.style.display = "none";
    }
  });

  if (firstMatch && q) {
    firstMatch.scrollIntoView({ behavior: "smooth" });
  }
}

// Mobile Tab Filter (Mengikuti vs FYP)
function filterByTab(tab) {
  document.querySelectorAll(".mobile-tabs .tab-item").forEach((btn) => btn.classList.remove("active"));
  event.target.classList.add("active");

  if (tab === "following") {
    if (!isFollowingAuthor) {
      showToast("Anda belum mengikuti kreator!");
    } else {
      showToast("Menampilkan feed dari yang Anda ikuti");
    }
  } else {
    showToast("Untuk Anda (FYP)");
  }
}

// Keyboard Navigation (Desktop)
document.addEventListener("keydown", (e) => {
  if (document.activeElement.tagName === "INPUT") return;
  if (document.querySelector(".post-detail-modal.active")) {
    if (e.key === "Escape") {
      document.querySelectorAll(".post-detail-modal.active").forEach((m) => m.classList.remove("active"));
    }
    return;
  }

  const container = document.getElementById("feed-container");
  const items = Array.from(document.querySelectorAll(".feed-item")).filter((el) => el.style.display !== "none");
  if (!items.length) return;

  const scrollTop = container.scrollTop;
  const itemHeight = items[0].offsetHeight;
  let currentIndex = Math.round(scrollTop / itemHeight);

  if (e.key === "ArrowDown" || e.key === "j") {
    e.preventDefault();
    if (currentIndex < items.length - 1) {
      items[currentIndex + 1].scrollIntoView({ behavior: "smooth" });
    }
  } else if (e.key === "ArrowUp" || e.key === "k") {
    e.preventDefault();
    if (currentIndex > 0) {
      items[currentIndex - 1].scrollIntoView({ behavior: "smooth" });
    }
  }
});

// Profile Page (TikTok App Style)
function openProfilePage() {
  const profileView = document.getElementById("profile-app-view");
  if (profileView) {
    profileView.classList.add("open");
  }
  // Update state active di dock bottom nav
  document.querySelectorAll(".mobile-bottom-nav .mobile-nav-btn").forEach((btn) => btn.classList.remove("active"));
  const profileNavBtn = document.getElementById("nav-btn-profile");
  if (profileNavBtn) profileNavBtn.classList.add("active");
}

function openAuthorProfileDesktop() {
  openPostModal("modal-author-desktop");
}

function closeProfilePage() {
  const profileView = document.getElementById("profile-app-view");
  if (profileView) {
    profileView.classList.remove("open");
  }
  // Kembalikan highlight active ke Beranda di dock bottom nav
  document.querySelectorAll(".mobile-bottom-nav .mobile-nav-btn").forEach((btn) => btn.classList.remove("active"));
  const homeNavBtn = document.getElementById("nav-btn-home");
  if (homeNavBtn) homeNavBtn.classList.add("active");
}

function jumpFromProfileToFeed(index) {
  closeProfilePage();
  scrollToPost(index);
}

function switchProfileTab(tab) {
  document.querySelectorAll(".profile-tab-btn").forEach((b) => b.classList.remove("active"));
  event.currentTarget.classList.add("active");

  if (tab === "likes") {
    showToast("Menampilkan video yang disukai");
  } else if (tab === "saved") {
    showToast("Menampilkan koleksi tersimpan");
  } else {
    showToast("Semua postingan");
  }
}
