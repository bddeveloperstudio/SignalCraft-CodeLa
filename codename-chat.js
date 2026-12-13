(function () {
  window.SignalCraftChat = {
    unsubscribe: null,
    renderChatView: function (rootEl) {
      if (this.unsubscribe) {
        this.unsubscribe();
        this.unsubscribe = null;
      }

      const profile = window.SignalCraftState.profile;
      const activeCodename = profile ? profile.codename : "Guest_Codename";

      rootEl.innerHTML = `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
            <div>
              <h2>Codename Group Chat</h2>
              <p class="muted">Real names are never shown in chat. Members chat using their Codename only.</p>
            </div>
            <span class="badge badge-green">Active Codename: ${activeCodename}</span>
          </div>
        </div>

        <div class="card">
          <div id="codename-messages-feed" class="chat-feed">
            <p class="muted">Loading messages...</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <input type="text" id="codename-msg-input" placeholder="Write a message as ${activeCodename}..." style="flex:1;min-width:220px;margin:0;" />
            <button class="btn btn-primary" id="codename-msg-send">Send</button>
          </div>
        </div>
      `;

      const feedEl = document.getElementById("codename-messages-feed");
      const inputEl = document.getElementById("codename-msg-input");
      const sendBtn = document.getElementById("codename-msg-send");

      this.unsubscribe = db
        .collection("codenameMessages")
        .orderBy("createdAt", "asc")
        .limitToLast(80)
        .onSnapshot(
          (snapshot) => {
            if (snapshot.empty) {
              feedEl.innerHTML = `<p class="muted">No messages yet. Start the Codename conversation.</p>`;
              return;
            }
            feedEl.innerHTML = snapshot.docs
              .map((doc) => {
                const d = doc.data();
                const safeCode = d.codename || "Agent_Node";
                const safeText = (d.text || "").replace(/</g, "&lt;").replace(/>/g, "&gt;");
                return `
                  <div class="chat-msg">
                    <div class="chat-meta">
                      <span>@${safeCode}</span>
                      <span>CODENAME ONLY</span>
                    </div>
                    <div>${safeText}</div>
                  </div>
                `;
              })
              .join("");
            feedEl.scrollTop = feedEl.scrollHeight;
          },
          (err) => {
            feedEl.innerHTML = `<p class="muted">Chat feed unavailable right now: ${err.message}</p>`;
          }
        );

      const sendMsg = async () => {
        if (!window.SignalCraftState.user) {
          showToast("Please log in to post in Codename Chat.");
          return;
        }
        const text = inputEl.value.trim();
        if (!text) return;

        await db.collection("codenameMessages").add({
          uid: window.SignalCraftState.user.uid,
          codename: window.SignalCraftState.profile.codename,
          text,
          createdAt: firebase.firestore.FieldValue.serverTimestamp()
        });
        inputEl.value = "";
      };

      sendBtn.onclick = sendMsg;
      inputEl.onkeydown = (e) => {
        if (e.key === "Enter") sendMsg();
      };
    }
  };
})();