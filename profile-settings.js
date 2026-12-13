(function () {
  function createMaskedSvgDataUrl(bgHex, visorHex, label) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160">
      <rect width="160" height="160" rx="80" fill="${bgHex}"/>
      <path d="M40 52 C40 34, 120 34, 120 52 L116 106 C116 122, 80 136, 80 136 C80 136, 44 122, 44 106 Z" fill="#111827" stroke="${visorHex}" stroke-width="4"/>
      <rect x="48" y="64" width="64" height="18" rx="9" fill="${visorHex}" opacity="0.9"/>
      <circle cx="65" cy="73" r="4" fill="#041019"/>
      <circle cx="95" cy="73" r="4" fill="#041019"/>
      <text x="80" y="152" text-anchor="middle" fill="#e6edf7" font-size="11" font-family="sans-serif">${label}</text>
    </svg>`;
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  }

  const MASK_AVATARS = [
    { id: "mask_cyan", name: "Cyan Mask", dataUrl: createMaskedSvgDataUrl("#09192c", "#00e5ff", "MASK-01") },
    { id: "mask_green", name: "Emerald Mask", dataUrl: createMaskedSvgDataUrl("#072217", "#00e676", "MASK-02") },
    { id: "mask_amber", name: "Amber Mask", dataUrl: createMaskedSvgDataUrl("#261904", "#ffab00", "MASK-03") },
    { id: "mask_crimson", name: "Crimson Mask", dataUrl: createMaskedSvgDataUrl("#290a12", "#ff5252", "MASK-04") },
    { id: "mask_violet", name: "Violet Mask", dataUrl: createMaskedSvgDataUrl("#180c2e", "#b388ff", "MASK-05") },
    { id: "mask_stealth", name: "Stealth Mask", dataUrl: createMaskedSvgDataUrl("#0d1117", "#93a4bc", "MASK-06") }
  ];

  window.MASK_AVATARS = MASK_AVATARS;

  window.SignalCraftProfile = {
    renderProfileView: function (rootEl) {
      if (!window.SignalCraftState.user || !window.SignalCraftState.profile) {
        rootEl.innerHTML = `
          <div class="card">
            <h2>Profile &amp; Settings</h2>
            <p class="muted">Please sign in first to customize your Codename and select a masked profile picture.</p>
          </div>
        `;
        return;
      }

      const profile = window.SignalCraftState.profile;
      let selectedMaskId = profile.maskId || MASK_AVATARS[0].id;
      let customMaskDataUrl = MASK_AVATARS.some((m) => m.dataUrl === profile.maskAvatar)
        ? ""
        : profile.maskAvatar || "";

      const currentPreviewUrl =
        customMaskDataUrl ||
        (MASK_AVATARS.find((m) => m.id === selectedMaskId) || MASK_AVATARS[0]).dataUrl;

      const maskGridHtml = MASK_AVATARS.map(
        (m) => `
          <div class="mask-option ${!customMaskDataUrl && m.id === selectedMaskId ? "selected" : ""}" data-mask-id="${m.id}">
            <img src="${m.dataUrl}" alt="${m.name}" style="width:56px;height:56px;border-radius:50%;" />
            <div style="font-size:0.78rem;margin-top:4px;">${m.name}</div>
          </div>
        `
      ).join("");

      rootEl.innerHTML = `
        <div class="card">
          <h2>Profile &amp; Settings (Masked Avatar Only)</h2>
          <p class="muted">Your profile picture must be a masked avatar. Unmasked photos are not permitted.</p>
          <div style="display:flex;align-items:center;gap:14px;margin-top:12px;flex-wrap:wrap;">
            <img id="profile-avatar-preview" src="${currentPreviewUrl}" alt="Masked Avatar" class="avatar-preview" />
            <div>
              <div><strong>Codename:</strong> <span class="badge badge-green">${profile.codename}</span></div>
              <div class="muted"><strong>Account Email:</strong> ${profile.email}</div>
              <div class="muted"><strong>Unlocked Books:</strong> ${(profile.unlockedBooks || []).length} / 60</div>
            </div>
          </div>
        </div>

        <div class="card">
          <h3>Change Codename &amp; Masked Picture</h3>
          <label for="codename-edit-input">Codename (Displayed in Codename Chat)</label>
          <input type="text" id="codename-edit-input" value="${profile.codename}" maxlength="28" />

          <label>Choose a Built-In Masked Avatar</label>
          <div class="mask-grid" id="built-in-mask-grid">${maskGridHtml}</div>

          <label for="mask-file-input" style="margin-top:14px;">Or Upload a Masked Image File (File name/label must indicate a mask, e.g. mask_custom.png)</label>
          <input type="file" id="mask-file-input" accept="image/*" />

          <button class="btn btn-success" id="save-profile-settings-btn">Save Profile Settings</button>
        </div>
      `;

      document.querySelectorAll("[data-mask-id]").forEach((el) => {
        el.onclick = () => {
          selectedMaskId = el.getAttribute("data-mask-id");
          customMaskDataUrl = "";
          const chosen = MASK_AVATARS.find((x) => x.id === selectedMaskId);
          document.getElementById("profile-avatar-preview").src = chosen.dataUrl;
          document.querySelectorAll("[data-mask-id]").forEach((x) => x.classList.remove("selected"));
          el.classList.add("selected");
        };
      });

      document.getElementById("mask-file-input").onchange = (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;

        const lowerName = file.name.toLowerCase();
        if (!lowerName.includes("mask")) {
          showToast("Profile picture must be a masked image (include 'mask' in the masked image file name or select a built-in mask).");
          e.target.value = "";
          return;
        }

        const reader = new FileReader();
        reader.onload = () => {
          customMaskDataUrl = String(reader.result);
          document.getElementById("profile-avatar-preview").src = customMaskDataUrl;
          document.querySelectorAll("[data-mask-id]").forEach((x) => x.classList.remove("selected"));
          showToast("Masked image selected. Click Save Profile Settings to apply.");
        };
        reader.readAsDataURL(file);
      };

      document.getElementById("save-profile-settings-btn").onclick = async () => {
        const nextCodename = document.getElementById("codename-edit-input").value.trim();
        if (!nextCodename) {
          showToast("Codename cannot be empty.");
          return;
        }

        const finalAvatar =
          customMaskDataUrl ||
          (MASK_AVATARS.find((m) => m.id === selectedMaskId) || MASK_AVATARS[0]).dataUrl;
        const finalMaskId = customMaskDataUrl ? "custom_mask" : selectedMaskId;

        await db.collection("users").doc(window.SignalCraftState.user.uid).update({
          codename: nextCodename,
          maskAvatar: finalAvatar,
          maskId: finalMaskId
        });

        window.SignalCraftState.profile.codename = nextCodename;
        window.SignalCraftState.profile.maskAvatar = finalAvatar;
        window.SignalCraftState.profile.maskId = finalMaskId;

        updateHeaderAuthUI();
        showToast("Profile settings saved with masked avatar.");
      };
    }
  };
})();