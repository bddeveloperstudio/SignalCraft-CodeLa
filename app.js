(function () {
  const TOOL_SPECS = [
    ["Nmap", "Network Discovery & Port Auditing", "nmap -sV -T4 192.168.1.0/24", "nmap -sC -sV -p 1-1000 --open scanme.nmap.org"],
    ["Masscan", "High-Speed Internet-Scale Port Scanner", "masscan 10.0.0.0/8 -p80,443 --rate=10000", "masscan 192.168.1.0/24 -p0-65535 --rate=5000 -oL results.txt"],
    ["RustScan", "Fast Modern Port Enumeration Wrapper", "rustscan -a 192.168.1.10 -- -sV", "rustscan -a 10.10.10.5 --ulimit 5000 -- -sC -sV"],
    ["Amass", "Attack Surface Mapping & Subdomain Discovery", "amass enum -passive -d example.com", "amass enum -active -d example.com -o amass_out.txt"],
    ["Subfinder", "Fast Passive Subdomain Enumeration", "subfinder -d example.com -silent", "subfinder -dL domains.txt -all -o subs.txt"],
    ["theHarvester", "OSINT Email, Host & Subdomain Collector", "theHarvester -d example.com -b crtsh,bing", "theHarvester -d example.com -l 200 -b all -f report.html"],
    ["Maltego", "Visual Link Analysis & OSINT Graph Investigation", "# Launch Maltego GUI -> New Graph -> Domain Transform", "# Export graph report after authorized OSINT investigation"],
    ["Shodan CLI", "Connected Device & Service Search via CLI", "shodan init YOUR_API_KEY && shodan count apache", "shodan host 93.184.216.34"],
    ["Recon-ng", "Modular Web Reconnaissance Framework", "recon-ng -w audit_workspace", "modules load recon/domains-hosts/hackertarget\nrun"],
    ["SpiderFoot", "Automated OSINT Collection & Correlation", "spiderfoot -l 127.0.0.1:5001", "sfcli.py -s http://127.0.0.1:5001 -t example.com -m sfp_dnsresolve"],
    ["DNSenum", "DNS Record & Zone Transfer Enumeration", "dnsenum example.com", "dnsenum --enum -p 0 -s 0 -f dns_wordlist.txt example.com"],
    ["Netdiscover", "Active/Passive ARP Network Host Discovery", "netdiscover -r 192.168.1.0/24", "netdiscover -p -i eth0"],
    ["Wireshark", "Deep Packet Capture & Protocol Inspection", "# Capture filter: host 192.168.1.10 and port 443", "# Display filter: tcp.flags.syn==1 && tcp.flags.ack==0"],
    ["Tcpdump", "Command-Line Network Packet Analyzer", "tcpdump -i eth0 -nn -c 50", "tcpdump -i eth0 -w capture.pcap port 53"],
    ["tshark", "Terminal Packet Dissection & Filter Engine", "tshark -r capture.pcap -Y 'http.request'", "tshark -i eth0 -T fields -e ip.src -e ip.dst -e tcp.dstport"],
    ["Aircrack-ng", "Wireless 802.11 Capture & Key Auditing", "airmon-ng start wlan0 && airodump-ng wlan0mon", "aircrack-ng -w wordlist.txt -b AA:BB:CC:DD:EE:FF capture-01.cap"],
    ["Kismet", "Wireless Network Detector, Sniffer & IDS", "kismet -c wlan0mon", "kismet_cap_linux_wifi --connect localhost:2501 --source wlan0mon"],
    ["Wifite", "Automated Wireless Auditing Workflow Tool", "wifite --kill --bully", "wifite --wpa --dict /usr/share/wordlists/rockyou.txt"],
    ["Bettercap", "Network & Wireless Monitoring Framework", "bettercap -iface eth0", "net.probe on; net.show"],
    ["Ettercap", "LAN Traffic Inspection & Protocol Analysis", "ettercap -T -q -i eth0 -M arp // //", "ettercap -T -i eth0 -r dump.pcap"],
    ["Responder", "LLMNR / NBT-NS / mDNS Network Responder", "responder -I eth0 -A", "responder -I eth0 -wd"],
    ["Hping3", "Custom TCP/IP Packet Crafting & Probing", "hping3 -S -p 80 -c 5 192.168.1.1", "hping3 --scan 1-1024 -S 192.168.1.1"],
    ["Iperf3", "Network Throughput & Bandwidth Benchmarking", "iperf3 -s", "iperf3 -c 192.168.1.50 -t 15"],
    ["Bmon", "Real-Time Bandwidth & Interface Rate Monitor", "bmon -p eth0", "bmon -o ascii:quitafter=5"],
    ["Burp Suite", "Web Application Proxy & Security Testing Suite", "# Proxy listener on 127.0.0.1:8080", "# Inspect HTTP requests/responses in Proxy & Repeater"],
    ["OWASP ZAP", "Web Application Vulnerability Scanner", "zap.sh -cmd -quickurl http://127.0.0.1:3000 -quickout report.html", "zap-cli quick-scan http://127.0.0.1:8080"],
    ["Nikto", "Web Server Configuration & Path Scanner", "nikto -h http://192.168.1.20", "nikto -h https://example.com -Tuning 123b -o nikto_report.txt"],
    ["Gobuster", "Directory, DNS & Virtual Host Brute-Forcer", "gobuster dir -u http://192.168.1.20 -w /usr/share/wordlists/dirb/common.txt", "gobuster vhost -u http://example.com -w vhosts.txt"],
    ["Ffuf", "Fast Web Fuzzer for Endpoints & Parameters", "ffuf -u http://192.168.1.20/FUZZ -w common.txt", "ffuf -u 'http://192.168.1.20/item?id=FUZZ' -w ids.txt -mc 200"],
    ["Dirsearch", "Web Path & Sensitive File Discovery Tool", "dirsearch -u http://192.168.1.20 -e php,html,js", "dirsearch -u https://example.com -t 30 --format=json -o dirs.json"],
    ["SQLmap", "Automated SQL Injection Detection & Audit", "sqlmap -u 'http://192.168.1.20/item.php?id=1' --batch", "sqlmap -u 'http://192.168.1.20/item.php?id=1' --dbs --batch"],
    ["Nuclei", "Template-Based Vulnerability Scanner", "nuclei -u https://example.com -t http/misconfiguration/", "nuclei -l targets.txt -severity medium,high,critical -o nuclei_out.txt"],
    ["Wafw00f", "Web Application Firewall Fingerprinting Tool", "wafw00f https://example.com", "wafw00f -a https://example.com"],
    ["WhatWeb", "Web Technology & CMS Fingerprinting", "whatweb https://example.com", "whatweb -v -a 3 https://example.com"],
    ["cURL", "HTTP / API Request & Header Inspection CLI", "curl -I https://example.com", "curl -X POST https://api.example.com/v1/check -H 'Content-Type: application/json' -d '{\"ping\":\"ok\"}'"],
    ["Postman", "# API Request & Collection Testing Workflow", "# Run collection tests via Newman CLI: newman run collection.json"],
    ["Hashcat", "High-Performance GPU Hash Auditing", "hashcat -m 0 hash.txt wordlist.txt", "hashcat -m 1000 ntlm.txt rockyou.txt -r /usr/share/hashcat/rules/best64.rule"],
    ["John the Ripper", "Password Hash Auditing & Cracker", "john hash.txt --wordlist=/usr/share/wordlists/rockyou.txt", "john --show hash.txt"],
    ["Hydra", "Network Authentication Protocol Audit Tool", "hydra -l admin -P passlist.txt ssh://192.168.1.15", "hydra -L users.txt -P passlist.txt 192.168.1.15 http-post-form '/login.php:user=^USER^&pass=^PASS^:Invalid'"],
    ["Medusa", "Parallel Network Login Testing Engine", "medusa -h 192.168.1.15 -u admin -P passlist.txt -M ssh", "medusa -H hosts.txt -U users.txt -P passlist.txt -M ftp -t 8"],
    ["Metasploit", "Security Validation & Exploit Framework", "msfconsole -q", "use auxiliary/scanner/portscan/tcp\nset RHOSTS 192.168.1.15\nrun"],
    ["Searchsploit", "Offline Exploit Database Search Utility", "searchsploit apache 2.4", "searchsploit -m 12345"],
    ["Netcat", "TCP/UDP Socket Utility & Banner Grabber", "nc -nv 192.168.1.15 80", "nc -lvnp 4444"],
    ["Socat", "Multipurpose Relay & Socket Bridge Tool", "socat TCP-LISTEN:8080,fork TCP:192.168.1.15:80", "socat -d -d PTY,link=/tmp/ttyS10,raw,echo=0 PTY,link=/tmp/ttyS11,raw,echo=0"],
    ["Chisel", "Fast TCP/UDP Tunnel Over HTTP/SSH", "chisel server --port 8080 --reverse", "chisel client 192.168.1.10:8080 R:9001:127.0.0.1:22"],
    ["Proxychains", "Proxy Chain Routing for CLI Utilities", "proxychains4 -q nmap -sT -Pn 192.168.1.15", "# Configure /etc/proxychains4.conf for authorized proxy routing"],
    ["BloodHound", "Active Directory Attack Path Graph Analyzer", "bloodhound-python -u audit -p 'Password123!' -d corp.local -dc dc01.corp.local -c All", "# Import JSON into BloodHound UI for AD audit"],
    ["Impacket", "Python Network Protocol & SMB/AD Toolset", "impacket-smbclient corp.local/user@192.168.1.25", "impacket-GetUserSPNs corp.local/user:'Password123!' -request"],
    ["Ghidra", "# Ghidra Reverse Engineering & Decompiler Workflow", "# Import binary, analyze functions, inspect decompiled C & document findings"],
    ["Radare2", "Command-Line Binary Analysis & Reverse Framework", "r2 -A target_binary", "aaa\npdf @ main"],
    ["Objdump & Strings", "Binary Strings & Disassembly Inspection", "strings -n 6 target_binary | head -n 40", "objdump -d -M intel target_binary | head -n 50"],
    ["GDB", "GNU Debugger for Runtime & Memory Analysis", "gdb -q ./target_binary", "break main\nrun\ninfo registers"],
    ["Volatility", "Memory Image Forensics & Process Analysis", "vol -f memory.raw windows.pslist", "vol -f memory.raw windows.netscan"],
    ["Autopsy", "Digital Forensics & Disk Image Investigation", "# Open disk image case, run file/hash/keyword ingest & export report"],
    ["Fail2ban", "Log Parser & Automated IP Ban Daemon", "fail2ban-client status", "fail2ban-client status sshd"],
    ["Suricata", "High-Performance Network IDS / IPS / NSM", "suricata -T -c /etc/suricata/suricata.yaml", "suricata -c /etc/suricata/suricata.yaml -i eth0"],
    ["Snort", "Signature & Anomaly Network IDS / IPS", "snort -T -c /etc/snort/snort.conf", "snort -A console -q -c /etc/snort/snort.conf -i eth0"],
    ["Wazuh", "Host Security Monitoring & SIEM Agent Control", "systemctl status wazuh-agent", "/var/ossec/bin/agent_control -l"],
    ["Trivy", "Container, Filesystem & Dependency Vulnerability Scanner", "trivy image alpine:3.19", "trivy fs --scanners vuln,secret ."],
    ["Lynis", "Linux Security Auditing & System Hardening Tool", "lynis audit system", "lynis show suggestions"]
  ];

  const UNLOCK_ADS_REQUIRED = 4;
  const DOWNLOAD_ADS_REQUIRED = 3;

  function getAllBooks() {
    const cfg = window.SignalCraftState.config || {};
    const customList = Array.isArray(cfg.customBooks) ? cfg.customBooks : [];

    const baseBooks = TOOL_SPECS.map(([toolName, subtitle, basicCmd, fullWorkflowCmd], index) => {
      const id = `book-${String(index + 1).padStart(2, "0")}`;
      const fullCode = [
        `// Complete Reference & Usage Code for ${toolName} (${id.toUpperCase()})`,
        `// Step 1: Basic Command`,
        `${basicCmd}`,
        ``,
        `// Step 2: Full Workflow Command`,
        `${fullWorkflowCmd}`,
        ``,
        `// Step 3: Verification Function`,
        `function run${toolName.replace(/[^A-Za-z0-9]/g, "")}Audit(scope) {`,
        `  if (!scope || !scope.authorized) throw new Error("Authorization required.");`,
        `  return { bookId: "${id}", tool: "${toolName}", starter: ${JSON.stringify(basicCmd)}, full: ${JSON.stringify(fullWorkflowCmd)} };`,
        `}`
      ].join("\n");

      return {
        id,
        number: index + 1,
        title: `${toolName} Complete Handbook`,
        toolName,
        subtitle,
        fullGuide: `Complete start-to-finish handbook for ${toolName}: setup, commands, practical examples, output analysis, and defense/hardening steps.`,
        fullCode
      };
    });

    const addedBooks = customList.map((cb, idx) => {
      const id = cb.id || `custom-book-${idx + 1}`;
      return {
        id,
        number: baseBooks.length + idx + 1,
        title: cb.title || `${cb.toolName || "Tool"} Handbook`,
        toolName: cb.toolName || "Custom Tool",
        subtitle: cb.subtitle || "Added via JS SignalCraft Admin Panel",
        fullGuide: cb.fullGuide || "Complete tool usage and defense reference added by admin.",
        fullCode: cb.fullCode || `// Complete code for ${cb.toolName || cb.title}\necho "Running ${cb.toolName || "tool"} full guide"`
      };
    });

    return [...baseBooks, ...addedBooks];
  }

  function triggerBookDownload(book) {
    const content = [
      `====================================================`,
      `${COMPANY_NAME} — ${book.title.toUpperCase()}`,
      `Book ID: ${book.id} | Tool: ${book.toolName} | Owner: ${OWNER_NAME}`,
      `====================================================`,
      ``,
      `OVERVIEW:`,
      `${book.fullGuide}`,
      ``,
      `COMPLETE CODE & COMMANDS (START TO FINISH):`,
      `${book.fullCode}`,
      ``,
      `----------------------------------------------------`,
      `Authorized educational & defensive security reference by ${COMPANY_NAME}.`,
      `Support: ${OWNER_CONTACT_EMAIL}`,
      `----------------------------------------------------`
    ].join("\n");

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${book.id}-${book.toolName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-complete-guide.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(`Downloaded ${book.title}!`);
  }

  window.SignalCraftBooks = {
    getBooks: getAllBooks,
    renderBooksView: function (rootEl) {
      const allBooks = getAllBooks();
      const unlocked = (window.SignalCraftState.profile && window.SignalCraftState.profile.unlockedBooks) || [];
      const adsenseCfg = (window.SignalCraftState.config && window.SignalCraftState.config.adsense) || {};

      let searchTerm = "";
      let adSession = null; // { type: "unlock" | "download", book: object, watched: number, required: number }

      function renderAdGateBox() {
        const gateEl = document.getElementById("book-ad-gate-area");
        if (!gateEl) return;
        if (!adSession) {
          gateEl.innerHTML = "";
          return;
        }

        const isUnlock = adSession.type === "unlock";
        const heading = isUnlock
          ? `Unlock Book via Ads — ${adSession.book.title}`
          : `Download Book via Ads — ${adSession.book.title}`;
        const instruction = isUnlock
          ? `Watch ${adSession.required} ads to open this book (${adSession.watched}/${adSession.required} completed).`
          : `Watch ${adSession.required} ads before downloading this book (${adSession.watched}/${adSession.required} completed).`;

        const slotHtml = adsenseCfg.enabled && adsenseCfg.headerSlotHtml
          ? adsenseCfg.headerSlotHtml
          : `<div class="muted">Ad Slot #${adSession.watched + 1} — ${COMPANY_NAME} Sponsor / AdSense Banner</div>`;

        gateEl.innerHTML = `
          <div class="card" style="border-color:var(--accent-cyan);">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
              <h3>${heading}</h3>
              <span class="badge badge-amber">Ad ${adSession.watched + 1} of ${adSession.required}</span>
            </div>
            <p class="muted" style="margin-top:6px;">${instruction}</p>
            <div class="card" style="background:#070d17;margin:12px 0;text-align:center;">
              ${slotHtml}
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn btn-success" id="confirm-ad-step-btn">Complete Ad ${adSession.watched + 1} / ${adSession.required}</button>
              <button class="btn" id="cancel-ad-gate-btn">Cancel</button>
            </div>
          </div>
        `;

        document.getElementById("cancel-ad-gate-btn").onclick = () => {
          adSession = null;
          renderAdGateBox();
        };

        document.getElementById("confirm-ad-step-btn").onclick = async () => {
          adSession.watched += 1;

          if (adSession.watched < adSession.required) {
            showToast(`Ad ${adSession.watched}/${adSession.required} completed. Continue to next ad.`);
            renderAdGateBox();
            return;
          }

          const finishedBook = adSession.book;
          const mode = adSession.type;
          adSession = null;

          if (mode === "unlock") {
            if (window.SignalCraftState.user) {
              await db.collection("users").doc(window.SignalCraftState.user.uid).set(
                {
                  unlockedBooks: firebase.firestore.FieldValue.arrayUnion(finishedBook.id)
                },
                { merge: true }
              );
            }
            if (!unlocked.includes(finishedBook.id)) {
              unlocked.push(finishedBook.id);
            }
            showToast(`${finishedBook.title} is now unlocked!`);
            renderInner();
          } else {
            renderAdGateBox();
            triggerBookDownload(finishedBook);
          }
        };
      }

      function renderInner() {
        const filtered = allBooks.filter(
          (b) =>
            b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            b.toolName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            b.subtitle.toLowerCase().includes(searchTerm.toLowerCase())
        );

        const booksHtml = filtered
          .map((book) => {
            const isUnlocked = unlocked.includes(book.id);
            return `
              <div class="card" style="margin:0;display:flex;flex-direction:column;justify-content:space-between;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <span class="badge">#${book.number} • ${book.toolName}</span>
                    <span class="badge ${isUnlocked ? "badge-green" : "badge-amber"}">${isUnlocked ? "OPENED" : UNLOCK_ADS_REQUIRED + " ADS TO OPEN"}</span>
                  </div>
                  <h3 style="margin-top:10px;">${book.title}</h3>
                  <p class="muted">${book.subtitle}</p>
                </div>

                <div style="margin-top:14px;">
                  ${
                    isUnlocked
                      ? `
                        <button class="btn btn-success" data-download-ads-book="${book.id}" style="width:100%;margin-bottom:8px;">Download (${DOWNLOAD_ADS_REQUIRED} Ads)</button>
                        <details open>
                          <summary class="btn" style="display:block;text-align:center;">Full Guide &amp; Complete Code</summary>
                          <p class="muted" style="margin-top:8px;">${book.fullGuide}</p>
                          <div class="code-block">${book.fullCode}</div>
                        </details>
                      `
                      : `
                        <button class="btn btn-primary" data-unlock-ads-book="${book.id}" style="width:100%;">Open Book (${UNLOCK_ADS_REQUIRED} Ads)</button>
                      `
                  }
                </div>
              </div>
            `;
          })
          .join("");

        rootEl.innerHTML = `
          <div class="card">
            <h2>Hack Books Store (${allBooks.length} Tool Books)</h2>
            <p class="muted">Watch ${UNLOCK_ADS_REQUIRED} ads to open any tool book and read its complete guide &amp; code. Before downloading a book, watch ${DOWNLOAD_ADS_REQUIRED} ads to start the file download.</p>
          </div>

          <div id="book-ad-gate-area"></div>

          <div class="card">
            <label for="book-search-input">Search Tool Books</label>
            <input type="text" id="book-search-input" value="${searchTerm}" placeholder="Search Nmap, Wireshark, Aircrack-ng, or any book..." />
            <div class="grid-3">${booksHtml}</div>
          </div>
        `;

        renderAdGateBox();

        document.getElementById("book-search-input").oninput = (e) => {
          searchTerm = e.target.value;
          renderInner();
        };

        rootEl.querySelectorAll("[data-unlock-ads-book]").forEach((btn) => {
          btn.onclick = () => {
            const b = allBooks.find((x) => x.id === btn.getAttribute("data-unlock-ads-book"));
            if (!b) return;
            adSession = {
              type: "unlock",
              book: b,
              watched: 0,
              required: UNLOCK_ADS_REQUIRED
            };
            renderAdGateBox();
            document.getElementById("book-ad-gate-area").scrollIntoView({ behavior: "smooth" });
          };
        });

        rootEl.querySelectorAll("[data-download-ads-book]").forEach((btn) => {
          btn.onclick = () => {
            const b = allBooks.find((x) => x.id === btn.getAttribute("data-download-ads-book"));
            if (!b) return;
            adSession = {
              type: "download",
              book: b,
              watched: 0,
              required: DOWNLOAD_ADS_REQUIRED
            };
            renderAdGateBox();
          