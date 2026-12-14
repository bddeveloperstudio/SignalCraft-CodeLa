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
      const user = window.SignalCraftState.user;
      const profile = window.SignalCraftState.profile;

      if (!user) {
        const previewMask = MASK_AVATARS[0].dataUrl;
        rootEl.innerHTML = `
          <div class="card">
            <h2>Profile &amp; Settings</h2>
            <p class="muted">Sign in with Google to view your company-assigned Codename, track class progress, and update your masked profile picture.</p>
            <div style="display:flex;align-items:center;gap:12px;margin-top:12px;">
              <img src="${previewMask}" alt="Default Mask" class="avatar-preview" />
              <button class="btn btn-primary" id="profile-signin-btn">Sign in with Google</button>
            </div>
          </div>
        `;
        document.getElementById("profile-signin-btn").onclick = async () => {
          try {
            const provider = new firebase.auth.GoogleAuthProvider();
            await auth.signInWithPopup(provider);
          } catch (err) {
            showToast("Sign-in error: " + err.message);
          }
        };
        return;
      }

      const safeProfile = profile || {
        uid: user.uid,
        email: user.email || "",
        codename: issueCompanyCodename(user.uid),
        maskAvatar: MASK_AVATARS[0].dataUrl,
        maskId: MASK_AVATARS[0].id,
        unlockedBooks: [],
        completedClasses: []
      };

      let selectedMaskId = safeProfile.maskId || MASK_AVATARS[0].id;
      let customMaskDataUrl = MASK_AVATARS.some((m) => m.dataUrl === safeProfile.maskAvatar)
        ? ""
        : safeProfile.maskAvatar || "";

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
          <h2>Member Profile &amp; Company Codename</h2>
          <div style="display:flex;align-items:center;gap:14px;margin-top:12px;flex-wrap:wrap;">
            <img id="profile-avatar-preview" src="${currentPreviewUrl}" alt="Masked Avatar" class="avatar-preview" />
            <div>
              <div><strong>Company Codename:</strong> <span class="badge badge-green">${safeProfile.codename}</span></div>
              <div class="muted"><strong>User UID:</strong> <code>${user.uid}</code></div>
              <div class="muted"><strong>Account Email:</strong> ${user.email || ""}</div>
              <div class="muted"><strong>Completed Classes:</strong> ${(safeProfile.completedClasses || []).length} / 100</div>
              <div class="muted"><strong>Unlocked Books:</strong> ${(safeProfile.unlockedBooks || []).length}</div>
            </div>
          </div>
        </div>

        <div class="card">
          <h3>Profile Settings — Masked Picture Only</h3>
          <p class="muted">Your Codename is assigned by ${COMPANY_NAME}. In Settings, you can change your profile picture using a masked avatar only.</p>

          <label>Select a Masked Avatar</label>
          <div class="mask-grid" id="built-in-mask-grid">${maskGridHtml}</div>

          <label for="mask-file-input" style="margin-top:14px;">Upload Masked Image (File name must contain "mask", e.g., my_mask.png)</label>
          <input type="file" id="mask-file-input" accept="image/*" />

          <button class="btn btn-success" id="save-profile-settings-btn">Save Masked Picture</button>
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

        if (!file.name.toLowerCase().includes("mask")) {
          showToast("Only masked images are allowed. Include 'mask' in the masked image file name or pick a mask above.");
          e.target.value = "";
          return;
        }

        const reader = new FileReader();
        reader.onload = () => {
          customMaskDataUrl = String(reader.result);
          document.getElementById("profile-avatar-preview").src = customMaskDataUrl;
          document.querySelectorAll("[data-mask-id]").forEach((x) => x.classList.remove("selected"));
          showToast("Masked image ready. Click Save Masked Picture.");
        };
        reader.readAsDataURL(file);
      };

      document.getElementById("save-profile-settings-btn").onclick = async () => {
        try {
          const finalAvatar =
            customMaskDataUrl ||
            (MASK_AVATARS.find((m) => m.id === selectedMaskId) || MASK_AVATARS[0]).dataUrl;
          const finalMaskId = customMaskDataUrl ? "custom_mask" : selectedMaskId;

          await db.collection("users").doc(user.uid).set(
            {
              codename: safeProfile.codename,
              codenameAssignedByCompany: true,
              maskAvatar: finalAvatar,
              maskId: finalMaskId
            },
            { merge: true }
          );

          window.SignalCraftState.profile = {
            ...safeProfile,
            maskAvatar: finalAvatar,
            maskId: finalMaskId
          };

          updateHeaderAuthUI();
          showToast("Masked profile picture saved.");
        } catch (err) {
          showToast("Failed to save profile settings: " + err.message);
        }
      };
    }
  };
})();