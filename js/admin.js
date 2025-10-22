document.addEventListener("DOMContentLoaded", () => {
  const saveBtn = document.getElementById('saveBtn');

  if (!saveBtn) return;

  saveBtn.addEventListener('click', () => {
    const reader = new FileReader();
    const reader2 = new FileReader();

    const name = document.getElementById('nameInput').value.trim();
    const username = document.getElementById('usernameInput').value.trim();
    const bio = document.getElementById('bioInput').value.trim();
    const following = document.getElementById('followingInput').value.trim();
    const followers = document.getElementById('followersInput').value.trim();
    const post1 = document.getElementById('post1Input').value.trim();
    const post2 = document.getElementById('post2Input').value.trim();

    const profileImageInput = document.getElementById('profileImageInput');
    const bannerImageInput = document.getElementById('bannerImageInput');

    const profileImageFile = profileImageInput.files[0];
    const bannerImageFile = bannerImageInput.files[0];

    const saveData = (profileImage, bannerImage) => {
      const profileData = {
        name,
        username,
        bio,
        following,
        followers,
        profileImage,
        bannerImage,
        posts: [post1, post2].filter(p => p)
      };

      localStorage.setItem('xprofile-data', JSON.stringify(profileData));
      alert("✅ Profile saved successfully!\nGo back to index.html to view changes.");
    };

    if (profileImageFile) {
      reader.onload = () => {
        const profileImage = reader.result;

        if (bannerImageFile) {
          reader2.onload = () => {
            const bannerImage = reader2.result;
            saveData(profileImage, bannerImage);
          };
          reader2.readAsDataURL(bannerImageFile);
        } else {
          saveData(profileImage, null);
        }
      };
      reader.readAsDataURL(profileImageFile);
    } else {
      if (bannerImageFile) {
        reader2.onload = () => {
          const bannerImage = reader2.result;
          saveData(null, bannerImage);
        };
        reader2.readAsDataURL(bannerImageFile);
      } else {
        saveData(null, null);
      }
    }
  });
});
