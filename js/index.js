window.addEventListener("DOMContentLoaded", () => {
  const data = JSON.parse(localStorage.getItem("xprofile-data"));
  if (!data) return;

  if (data.name) {
    const nameEl = document.querySelector(".name");
    if (nameEl) {
      nameEl.childNodes[0].nodeValue = data.name + " ";
    }
  }

  if (data.username) {
    const usernameEl = document.querySelector(".username");
    if (usernameEl) {
      usernameEl.textContent = data.username.startsWith("@") ? data.username : "@" + data.username;
    }
  }

  if (data.bio) {
    const bioEl = document.querySelector(".bio");
    if (bioEl) {
      bioEl.textContent = data.bio;
    }
  }

  if (data.following) {
    const stats = document.querySelectorAll(".stats div span");
    if (stats[0]) stats[0].textContent = data.following;
  }

  if (data.followers) {
    const stats = document.querySelectorAll(".stats div span");
    if (stats[1]) stats[1].textContent = data.followers;
  }

  if (data.profileImage) {
    const avatar = document.querySelector(".avatar");
    const tweetAvatars = document.querySelectorAll(".tweet img");
    if (avatar) avatar.src = data.profileImage;
    tweetAvatars.forEach(img => img.src = data.profileImage);
  }

  if (data.bannerImage) {
    const banner = document.querySelector(".banner");
    if (banner) {
      banner.style.backgroundImage = `url('${data.bannerImage}')`;
    }
  }

  // Remove old tweet(s)
  const existingTweets = document.querySelectorAll(".tweet");
  existingTweets.forEach(tweet => tweet.remove());

  if (data.posts && data.posts.length) {
    const tabs = document.querySelector(".tabs");
    data.posts.forEach(post => {
      const tweet = document.createElement("div");
      tweet.className = "tweet";
      tweet.innerHTML = `
        <img src="${data.profileImage || 'images/profilephoto.jpeg'}" alt="${data.name || 'User'}">
        <div class="tweet-content">
          <h4>${data.name || 'Crash'} <span class="verified">
            <svg viewBox="0 0 24 24" fill="#1D9BF0" style="width:18px;height:18px;"><path d="M22.25 12.09c0-.46-.05-.92-.13-1.37l2.06-1.6-2.06-3.58-2.49.48a7.92 7.92 0 00-2.15-1.24L16.6 2h-4.68l-.88 2.78a7.96 7.96 0 00-2.15 1.24L6.4 5.54 4.34 9.12l2.06 1.6c-.08.45-.13.91-.13 1.37s.05.92.13 1.37l-2.06 1.6 2.06 3.58 2.49-.48a7.96 7.96 0 002.15 1.24L11.92 22h4.68l.88-2.78a7.92 7.92 0 002.15-1.24l2.49.48 2.06-3.58-2.06-1.6c.08-.45.13-.91.13-1.37zm-12.25.91l-2-2 1.41-1.41L10 10.59l3.83-3.83L15.24 8l-5 5z"/></svg>
          </span> · now</h4>
          <p>${post}</p>
        </div>
      `;
      tabs.insertAdjacentElement("afterend", tweet);
    });
  }
});
