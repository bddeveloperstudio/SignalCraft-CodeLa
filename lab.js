(function () {
  const SIMULATED_TOOL_NAMES = [
    "NetProbe-X", "PacketLens", "AirPulse-Sim", "PortBeacon", "WebShield-Scan",
    "DnsTrace-Sim", "BannerSpy-Sim", "AuthCheck-Sim", "SocketRelay-Sim", "LogWatch-Sim",
    "SubMap-Sim", "HeaderAudit-Sim", "WifiBeacon-Sim", "FlowMeter-Sim", "ApiEcho-Sim",
    "HashLab-Sim", "VaultCheck-Sim", "TraceRoute-Sim", "FuzzLite-Sim", "GuardRule-Sim",
    "ProxyHop-Sim", "SniffView-Sim", "ChannelScan-Sim", "ServiceMap-Sim", "CookieCheck-Sim",
    "SslInspect-Sim", " ArpEcho-Sim", "BeaconDrop-Sim", "CrawlLite-Sim", "RuleTest-Sim",
    "TunnelSim-X", "FrameCount-Sim", "BandView-Sim", "HostPing-Sim", "ParamCheck-Sim",
    "CveLookup-Sim", "HexPeek-Sim", "SysAudit-Sim", "AlertSim-X", "HardCheck-Sim"
  ];

  const MISSIONS = [
    {
      id: "mission-1",
      title: "Mission 01: Simulated Perimeter Mapping",
      difficulty: "Level 101",
      prompt: "Run simulated command 'sim-map --target lab-subnet' in the terminal to inspect open mock ports and verify basic defense rules.",
      requiredCommand: "sim-map --target lab-subnet",
      rewardCode: "SC-MIS-101"
    },
    {
      id: "mission-2",
      title: "Mission 02: Simulated Packet Frame Check",
      difficulty: "Level 102",
      prompt: "Run simulated command 'sim-frame --iface sim0' to inspect mock packet counters and practice safe triage.",
      requiredCommand: "sim-frame --iface sim0",
      rewardCode: "SC-MIS-102"
    },
    {
      id: "mission-3",
      title: "Mission 03: Simulated Wireless Channel Audit",
      difficulty: "Level 103",
      prompt: "Run simulated command 'sim-air --band 2.4ghz' to review mock channel signals ethically.",
      requiredCommand: "sim-air --band 2.4ghz",
      rewardCode: "SC-MIS-103"
    },
    {
      id: "mission-4",
      title: "Mission 04: Basic Script & Hardening Check",
      difficulty: "Level 104",
      prompt: "Run simulated command 'sim-code --verify basic' to validate your starter script output.",
      requiredCommand: "sim-code --verify basic",
      rewardCode: "SC-MIS-104"
    },
    {
      id: "mission-5",
      title: "Mission 05: Full Lab Graduation Check",
      difficulty: "Level 105",
      prompt: "Run simulated command 'sim-status --all' to complete the post-100 mission checkpoint.",
      requiredCommand: "sim-status --all",
      rewardCode: "SC-MIS-105"
    }
  ];

  function getToolsForClass(classNumber) {
    if (classNumber < 20) return [];
    const offset = ((classNumber - 20) * 10) % SIMULATED_TOOL_NAMES.length;
    const list = [];
    for (let i = 0; i < 10; i++) {
      const name = SIMULATED_TOOL_NAMES[(offset + i) % SIMULATED_TOOL_NAMES.length];
      list.push({
        slot: i + 1,
        simName: name,
        simCommand: `sim-run ${name.toLowerCase()} --mode basic`,
        basicCode: `// Simulated basic starter code for ${name} (Class ${classNumber})\nfunction runBasic${i + 1}(target) {\n  return { tool: "${name}", target: target || "sandbox.local", status: "SIMULATED_BASIC_OK" };\n}\nconsole.log(runBasic${i + 1}("sandbox.local"));`
      });
    }
    return list;
  }

  function buildClassItem(classNumber) {
    const isCodingFocus = classNumber % 2 === 0;
    const topic = isCodingFocus
      ? `Coding & Scripting Foundations — Module ${classNumber}`
      : `Ethical Hacking & Defense Concepts — Module ${classNumber}`;
    const tools = getToolsForClass(classNumber);

    return {
      number: classNumber,
      title: `Class ${classNumber}: ${topic}`,
      track: isCodingFocus ? "Coding" : "Ethical Hacking",
      summary: classNumber < 20
        ? "Core concept lesson with safe simulated terminal practice. Simulated 10-tool packs begin at Class 20."
        : "Includes 10 simulated (mock) tools with basic starter code only. For full tool coverage and complete codes, purchase the matching book in Hack Books Store.",
      basicLessonCode: isCodingFocus
        ? `// Starter Python/JS concept snippet for Class ${classNumber}\nconst labMode = "SIMULATION_ONLY";\nconst classLevel = ${classNumber};\nconsole.log("JS SignalCraft Class:", classLevel, "Mode:", labMode);`
        : `# Simulated ethical check note for Class ${classNumber}\n# Real commands and real tools are excluded from free classes.\nECHO "Authorized lab simulation active for Class ${classNumber}"`,
      tools
    };
  }

  const CLASSES = Array.from({ length: 100 }, (_, idx) => buildClassItem(idx + 1));

  function evaluateTerminalCommand(rawInput, activeClass, activeMission) {
    const cmd = rawInput.trim();
    if (!cmd) return "";
    if (cmd === "help") {
      return [
        "Available simulated terminal commands:",
        "  help                  - Show simulated command help",
        "  clear                 - Clear terminal screen",
        "  class-info            - Show current class details",
        "  run-basic             - Run basic starter code for current class",
        "  sim-tools             - List 10 simulated tools (Class 20+)",
        "  sim-run <tool>        - Run simulated mock tool (basic output only)",
        "  sim-map --target lab-subnet",
        "  sim-frame --iface sim0",
        "  sim-air --band 2.4ghz",
        "  sim-code --verify basic",
        "  sim-status --all",
        "Note: Real hacking tools and real exploit/attack commands are not provided here. Buy books in Hack Books Store for full details."
      ].join("\n");
    }
    if (cmd === "clear") {
      return "__CLEAR__";
    }
    if (cmd === "class-info") {
      return `[SIM] ${activeClass.title} | Track: ${activeClass.track} | Simulated Tools: ${activeClass.tools.length}`;
    }
    if (cmd === "run-basic") {
      return `[SIM OUTPUT | Class ${activeClass.number}]:\n${activeClass.basicLessonCode}\n-> Executed in safe simulated sandbox.`;
    }
    if (cmd === "sim-tools") {
      if (!activeClass.tools.length) {
        return "[SIM] Simulated 10-tool packs start from Class 20. Use 'run-basic' or 'help'.";
      }
      return activeClass.tools
        .map((t) => `  ${t.slot}. ${t.simName}  ->  try: ${t.simCommand}`)
        .join("\n");
    }
    if (cmd.startsWith("sim-run ")) {
      const targetTool = cmd.replace("sim-run ", "").trim();
      return `[SIMULATED TOOL ONLY - NOT REAL] Running mock '${targetTool}' with basic output.\n-> Basic check finished. Want full tool documentation and complete codes? Open Hack Books Store.`;
    }
    if (activeMission && cmd === activeMission.requiredCommand) {
      return `[MISSION VERIFIED] Command '${cmd}' succeeded! Reward Token: ${activeMission.rewardCode}`;
    }
    if (["sim-map --target lab-subnet", "sim-frame --iface sim0", "sim-air --band 2.4ghz", "sim-code --verify basic", "sim-status --all"].includes(cmd)) {
      return `[SIMULATED RESULT] '${cmd}' returned mock safe telemetry. (Simulated environment only)`;
    }
    return `[SIM] Unknown or non-simulated command '${cmd}'. Type 'help' for allowed simulated commands.`;
  }

  window.SignalCraftLab = {
    classes: CLASSES,
    missions: MISSIONS,
    renderLabView: function (rootEl) {
      let selectedClassNum = 20;
      let selectedMissionId = MISSIONS[0].id;
      let modeTab = "classes"; // "classes" | "missions"

      function renderInner() {
        const currentClass = CLASSES.find((c) => c.number === selectedClassNum) || CLASSES[19];
        const currentMission = MISSIONS.find((m) => m.id === selectedMissionId) || MISSIONS[0];

        rootEl.innerHTML = `
          <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">
              <div>
                <h2>Ethical Hacking Lab (Classes 1–100 + Missions After 100)</h2>
                <p class="muted">Simulated tools &amp; simulated commands only. From Class 20 onward, each class features 10 simulated tools with basic starter code. For full tool guides and complete codes, visit Hack Books Store.</p>
              </div>
              <div style="display:flex;gap:8px;">
                <button class="btn ${modeTab === "classes" ? "btn-primary" : ""}" id="tab-lab-classes">Classes (1–100)</button>
                <button class="btn ${modeTab === "missions" ? "btn-primary" : ""}" id="tab-lab-missions">Missions (After 100)</button>
              </div>
            </div>
          </div>

          <div id="lab-content-area"></div>

          <div class="card terminal-box">
            <h3>Simulated Lab Terminal (Safe Mock Commands Only)</h3>
            <p class="muted">Type <code>help</code> to see simulated commands. Real tools and real attack/system commands are excluded.</p>
            <div id="lab-terminal-screen" class="terminal-screen">JS SignalCraft Simulated Terminal Ready [SIMULATION MODE]\nType 'help' and press Run.\n</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <input type="text" id="lab-terminal-input" placeholder="Enter simulated command (e.g. help, sim-tools, run-basic)..." style="flex:1;min-width:220px;margin:0;" />
              <button class="btn btn-success" id="lab-terminal-run">Run Command</button>
              <button class="btn" id="lab-terminal-clear">Clear</button>
            </div>
          </div>
        `;

        document.getElementById("tab-lab-classes").onclick = () => {
          modeTab = "classes";
          renderInner();
        };
        document.getElementById("tab-lab-missions").onclick = () => {
          modeTab = "missions";
          renderInner();
        };

        const area = document.getElementById("lab-content-area");

        if (modeTab === "classes") {
          const optionsHtml = CLASSES.map(
            (c) => `<option value="${c.number}" ${c.number === currentClass.number ? "selected" : ""}>Class ${c.number} (${c.track})</option>`
          ).join("");

          const toolsHtml = currentClass.tools.length
            ? currentClass.tools
                .map(
                  (t) => `
                  <div class="card" style="background:#09111e;margin-bottom:10px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                      <strong>#${t.slot} — ${t.simName} <span class="badge">Simulated Tool</span></strong>
                      <button class="btn" data-sim-cmd="${t.simCommand}">Test in Terminal</button>
                    </div>
                    <p class="muted" style="margin-top:6px;">Basic Starter Code Only (Full tool details &amp; complete code in Hack Books Store):</p>
                    <div class="code-block">${t.basicCode}</div>
                  </div>
                `
                )
                .join("")
            : `<p class="muted">Classes 1–19 cover foundational coding &amp; ethical security concepts. Select Class 20 or higher to view 10 simulated tools per class.</p>`;

          area.innerHTML = `
            <div class="card">
              <label for="class-selector">Select Class (1 to 100)</label>
              <select id="class-selector">${optionsHtml}</select>
              <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                <h3>${currentClass.title}</h3>
                <span class="badge badge-green">${currentClass.track}</span>
              </div>
              <p class="muted" style="margin-top:6px;">${currentClass.summary}</p>
              <div class="code-block">${currentClass.basicLessonCode}</div>
              <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
                <button class="btn btn-primary" id="mark-class-complete-btn">Mark Class ${currentClass.number} Completed</button>
                <button class="btn" id="prev-class-btn">Previous Class</button>
                <button class="btn" id="next-class-btn">Next Class</button>
              </div>
            </div>
            <div class="card">
              <h3>Simulated Tools in Class ${currentClass.number} (${currentClass.tools.length} Tools)</h3>
              ${toolsHtml}
            </div>
          `;

          document.getElementById("class-selector").onchange = (e) => {
            selectedClassNum = Number(e.target.value);
            renderInner();
          };
          document.getElementById("prev-class-btn").onclick = () => {
            if (selectedClassNum > 1) {
              selectedClassNum -= 1;
              renderInner();
            }
          };
          document.getElementById("next-class-btn").onclick = () => {
            if (selectedClassNum < 100) {
              selectedClassNum += 1;
              renderInner();
            }
          };
          document.getElementById("mark-class-complete-btn").onclick = async () => {
            if (!window.SignalCraftState.user) {
              showToast("Please log in first to save class progress.");
              return;
            }
            const uid = window.SignalCraftState.user.uid;
            await db.collection("users").doc(uid).update({
              completedClasses: firebase.firestore.FieldValue.arrayUnion(currentClass.number)
            });
            if (!window.SignalCraftState.profile.completedClasses.includes(currentClass.number)) {
              window.SignalCraftState.profile.completedClasses.push(currentClass.number);
            }
            showToast(`Class ${currentClass.number} saved as completed.`);
          };

          area.querySelectorAll("[data-sim-cmd]").forEach((btn) => {
            btn.onclick = () => {
              const inputEl = document.getElementById("lab-terminal-input");
              inputEl.value = btn.getAttribute("data-sim-cmd");
              document.getElementById("lab-terminal-run").click();
            };
          });
        } else {
          const missionCards = MISSIONS.map(
            (m) => `
              <div class="card" style="background:#09111e;margin-bottom:10px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <strong>${m.title}</strong>
                  <span class="badge badge-amber">${m.difficulty}</span>
                </div>
                <p class="muted" style="margin-top:6px;">${m.prompt}</p>
                <div style="margin-top:10px;display:flex;gap:8px;flex-wrap:wrap;">
                  <button class="btn btn-primary" data-select-mission="${m.id}">Load in Terminal</button>
                  <button class="btn btn-success" data-complete-mission="${m.id}">Complete Mission</button>
                </div>
              </div>
            `
          ).join("");

          area.innerHTML = `
            <div class="card">
              <h3>Post-100 Missions (After Class 100)</h3>
              <p class="muted">Complete all 100 classes first, then tackle these simulated mission challenges in the terminal below.</p>
              <div style="margin-top:12px;">${missionCards}</div>
            </div>
          `;

          area.querySelectorAll("[data-select-mission]").forEach((btn) => {
            btn.onclick = () => {
              selectedMissionId = btn.getAttribute("data-select-mission");
              const m = MISSIONS.find((x) => x.id === selectedMissionId);
              const inputEl = document.getElementById("lab-terminal-input");
              inputEl.value = m.requiredCommand;
              showToast(`Loaded ${m.title} command into terminal.`);
            };
          });

          area.querySelectorAll("[data-complete-mission]").forEach((btn) => {
            btn.onclick = async () => {
              const mId = btn.getAttribute("data-complete-mission");
              if (!window.SignalCraftState.user) {
                showToast("Please log in first to save mission progress.");
                return;
              }
              const uid = window.SignalCraftState.user.uid;
              await db.collection("users").doc(uid).update({
                completedMissions: firebase.firestore.FieldValue.arrayUnion(mId)
              });
              if (!window.SignalCraftState.profile.completedMissions.includes(mId)) {
                window.SignalCraftState.profile.completedMissions.push(mId);
              }
              showToast(`Mission ${mId} recorded.`);
            };
          });
        }

        const screenEl = document.getElementById("lab-terminal-screen");
        const inputEl = document.getElementById("lab-terminal-input");
        const runBtn = document.getElementById("lab-terminal-run");
        const clearBtn = document.getElementById("lab-terminal-clear");

        const executeInput = () => {
          const val = inputEl.value;
          if (!val.trim()) return;
          const output = evaluateTerminalCommand(val, currentClass, currentMission);
          if (output === "__CLEAR__") {
            screenEl.textContent = "";
          } else {
            screenEl.textContent += `\n$ ${val}\n${output}\n`;
            screenEl.scrollTop = screenEl.scrollHeight;
          }
          inputEl.value = "";
        };

        runBtn.onclick = executeInput;
        inputEl.onkeydown = (e) => {
          if (e.key === "Enter") executeInput();
        };
        clearBtn.onclick = () => {
          screenEl.textContent = "Terminal cleared [SIMULATION MODE].\n";
        };
      }

      renderInner();
    }
  };
})();