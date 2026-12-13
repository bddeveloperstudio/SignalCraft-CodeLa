(function () {
  const TOOL_SPECS = [
    ["Nmap", "Network Discovery & Port Auditing", "nmap -sV -T4 192.168.1.0/24", "nmap -sC -sV -p 1-1000 --open scanme.nmap.org"],
    ["Masscan", "High-Speed Internet-Scale Port Scanner", "masscan 10.0.0.0/8 -p80,443 --rate=10000", "masscan 192.168.1.0/24 -p0-65535 --rate=5000 -oL results.txt"],
    ["RustScan", "Fast Modern Port Enumeration Wrapper", "rustscan -a 192.168.1.10 -- -sV", "rustscan -a 10.10.10.5 --ulimit 5000 -- -sC -sV"],
    ["Amass", "Attack Surface Mapping & Subdomain Discovery", "amass enum -passive -d example.com", "amass enum -active -d example.com -o amass_out.txt"],
    ["Subfinder", "Fast Passive Subdomain Enumeration", "subfinder -d example.com -silent", "subfinder -dL domains.txt -all -o subs.txt"],
    ["theHarvester", "OSINT Email, Host & Subdomain Collector", "theHarvester -d example.com -b crtsh,bing", "theHarvester -d example.com -l 200 -b all -f report.html"],
    ["Maltego", "Visual Link Analysis & OSINT Graph Investigation", "# Launch Maltego GUI -> New Graph -> Domain Transform\n# Inspect DNSName, MXRecord, Netblock & Person entities", "# Run Machine: Footprint L1 / Company Stalker on authorized target\n# Export graph report for security assessment documentation"],
    ["Shodan CLI", "Connected Device & Service Search via CLI", "shodan init YOUR_API_KEY && shodan count apache", "shodan host 93.184.216.34"],
    ["Recon-ng", "Modular Web Reconnaissance Framework", "recon-ng -w audit_workspace", "modules load recon/domains-hosts/hackertarget\nrun"],
    ["SpiderFoot", "Automated OSINT Collection & Correlation", "spiderfoot -l 127.0.0.1:5001", "sfcli.py -s http://127.0.0.1:5001 -t example.com -m sfp_dnsresolve"],
    ["DNSenum", "DNS Record & Zone Transfer Enumeration", "dnsenum example.com", "dnsenum --enum -p 0 -s 0 -f dns_wordlist.txt example.com"],
    ["Netdiscover", "Active/Passive ARP Network Host Discovery", "netdiscover -r 192.168.1.0/24", "netdiscover -p -i eth0"],
    ["Wireshark", "Deep Packet Capture & Protocol Inspection", "# Capture filter in Wireshark:\nhost 192.168.1.10 and port 443", "# Display filter in Wireshark:\ntcp.flags.syn==1 && tcp.flags.ack==0"],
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
    ["Burp Suite", "Web Application Proxy & Security Testing Suite", "# Configure browser proxy to 127.0.0.1:8080\n# Enable Proxy -> Intercept & HTTP History", "# Use Repeater & Intruder on authorized test application\n# Save project file (.burp) for remediation review"],
    ["OWASP ZAP", "Web Application Vulnerability Scanner", "zap.sh -cmd -quickurl http://127.0.0.1:3000 -quickout report.html", "zap-cli quick-scan --self-contained --start-options '-config api.disablekey=true' http://127.0.0.1:8080"],
    ["Nikto", "Web Server Configuration & Path Scanner", "nikto -h http://192.168.1.20", "nikto -h https://example.com -Tuning 123b -o nikto_report.txt"],
    ["Gobuster", "Directory, DNS & Virtual Host Brute-Forcer", "gobuster dir -u http://192.168.1.20 -w /usr/share/wordlists/dirb/common.txt", "gobuster vhost -u http://example.com -w vhosts.txt"],
    ["Ffuf", "Fast Web Fuzzer for Endpoints & Parameters", "ffuf -u http://192.168.1.20/FUZZ -w common.txt", "ffuf -u 'http://192.168.1.20/item?id=FUZZ' -w ids.txt -mc 200"],
    ["Dirsearch", "Web Path & Sensitive File Discovery Tool", "dirsearch -u http://192.168.1.20 -e php,html,js", "dirsearch -u https://example.com -t 30 --format=json -o dirs.json"],
    ["SQLmap", "Automated SQL Injection Detection & Audit", "sqlmap -u 'http://192.168.1.20/item.php?id=1' --batch", "sqlmap -u 'http://192.168.1.20/item.php?id=1' --dbs --batch"],
    ["Nuclei", "Template-Based Vulnerability Scanner", "nuclei -u https://example.com -t http/misconfiguration/", "nuclei -l targets.txt -severity medium,high,critical -o nuclei_out.txt"],
    ["Wafw00f", "Web Application Firewall Fingerprinting Tool", "wafw00f https://example.com", "wafw00f -a https://example.com"],
    ["WhatWeb", "Web Technology & CMS Fingerprinting", "whatweb https://example.com", "whatweb -v -a 3 https://example.com"],
    ["cURL", "HTTP / API Request & Header Inspection CLI", "curl -I https://example.com", "curl -X POST https://api.example.com/v1/check -H 'Content-Type: application/json' -d '{\"ping\":\"ok\"}'"],
    ["Postman", "# API Request & Collection Testing Workflow\n# 1. Create GET/POST request with Auth headers\n# 2. Run assertions in Tests tab", "# 3. Export environment & collection JSON\n# 4. Execute via Newman CLI: newman run collection.json"],
    ["Hashcat", "High-Performance GPU Hash Auditing", "hashcat -m 0 hash.txt wordlist.txt", "hashcat -m 1000 ntlm.txt rockyou.txt -r /usr/share/hashcat/rules/best64.rule"],
    ["John the Ripper", "Password Hash Auditing & Cracker", "john hash.txt --wordlist=/usr/share/wordlists/rockyou.txt", "john --show hash.txt"],
    ["Hydra", "Network Authentication Protocol Audit Tool", "hydra -l admin -P passlist.txt ssh://192.168.1.15", "hydra -L users.txt -P passlist.txt 192.168.1.15 http-post-form '/login.php:user=^USER^&pass=^PASS^:Invalid'"],
    ["Medusa", "Parallel Network Login Testing Engine", "medusa -h 192.168.1.15 -u admin -P passlist.txt -M ssh", "medusa -H hosts.txt -U users.txt -P passlist.txt -M ftp -t 8"],
    ["Metasploit", "Security Validation & Exploit Framework", "msfconsole -q", "use auxiliary/scanner/portscan/tcp\nset RHOSTS 192.168.1.15\nrun"],
    ["Searchsploit", "Offline Exploit Database Search Utility", "searchsploit apache 2.4", "searchsploit -m 12345"],
    ["Netcat", "TCP/UDP Socket Utility & Banner Grabber", "nc -nv 192.168.1.15 80", "nc -lvnp 4444"],
    ["Socat", "Multipurpose Relay & Socket Bridge Tool", "socat TCP-LISTEN:8080,fork TCP:192.168.1.15:80", "socat -d -d PTY,link=/tmp/ttyS10,raw,echo=0 PTY,link=/tmp/ttyS11,raw,echo=0"],
    ["Chisel", "Fast TCP/UDP Tunnel Over HTTP/SSH", "chisel server --port 8080 --reverse", "chisel client 192.168.1.10:8080 R:9001:127.0.0.1:22"],
    ["Proxychains", "Proxy Chain Routing for CLI Utilities", "proxychains4 -q nmap -sT -Pn 192.168.1.15", "# Edit /etc/proxychains4.conf -> strict_chain\n# Add socks5 127.0.0.1 9050 at bottom"],
    ["BloodHound", "Active Directory Attack Path Graph Analyzer", "bloodhound-python -u audit -p 'Password123!' -d corp.local -dc dc01.corp.local -c All", "# Import JSON files into BloodHound UI\n# Query: Shortest Paths to Domain Admins"],
    ["Impacket", "Python Network Protocol & SMB/AD Toolset", "impacket-smbclient corp.local/user@192.168.1.25", "impacket-GetUserSPNs corp.local/user:'Password123!' -request"],
    ["Ghidra", "# Ghidra Reverse Engineering & Decompiler Workflow\n# 1. File -> New Project -> Import binary\n# 2. Double-click binary & accept default analysis", "# 3. Inspect Function Graph & Decompile C view\n# 4. Rename variables & export annotated code/notes"],
    ["Radare2", "Command-Line Binary Analysis & Reverse Framework", "r2 -A target_binary", "aaa\npdf @ main"],
    ["Objdump & Strings", "Binary Strings & Disassembly Inspection", "strings -n 6 target_binary | head -n 40", "objdump -d -M intel target_binary | head -n 50"],
    ["GDB", "GNU Debugger for Runtime & Memory Analysis", "gdb -q ./target_binary", "break main\nrun\ninfo registers"],
    ["Volatility", "Memory Image Forensics & Process Analysis", "vol -f memory.raw windows.pslist", "vol -f memory.raw windows.netscan"],
    ["Autopsy", "Digital Forensics & Disk Image Investigation", "# Launch Autopsy -> Create New Case\n# Add Disk Image / Local Disk data source", "# Run File Type, Hash Lookup & Keyword ingest modules\n# Generate HTML/CSV forensic report"],
    ["Fail2ban", "Log Parser & Automated IP Ban Daemon", "fail2ban-client status", "fail2ban-client status sshd"],
    ["Suricata", "High-Performance Network IDS / IPS / NSM", "suricata -T -c /etc/suricata/suricata.yaml", "suricata -c /etc/suricata/suricata.yaml -i eth0"],
    ["Snort", "Signature & Anomaly Network IDS / IPS", "snort -T -c /etc/snort/snort.conf", "snort -A console -q -c /etc/snort/snort.conf -i eth0"],
    ["Wazuh", "Host Security Monitoring & SIEM Agent Control", "systemctl status wazuh-agent", "/var/ossec/bin/agent_control -l"],
    ["Trivy", "Container, Filesystem & Dependency Vulnerability Scanner", "trivy image alpine:3.19", "trivy fs --scanners vuln,secret ."],
    ["Lynis", "Linux Security Auditing & System Hardening Tool", "lynis audit system", "lynis show suggestions"]
  ];

  const BOOKS = TOOL_SPECS.map(([toolName, subtitle, basicCmd, fullWorkflowCmd], index) => {
    const id = `book-${String(index + 1).padStart(2, "0")}`;
    const fullCode = [
      `// Complete Reference & Usage Code for ${toolName} (${id.toUpperCase()})`,
      `// Part 1: Basic Check`,
      `${basicCmd}`,
      ``,
      `// Part 2: Extended Audit & Verification Workflow`,
      `${fullWorkflowCmd}`,
      ``,
      `// Part 3: Automated Verification Helper`,
      `function audit${toolName.replace(/[^A-Za-z0-9]/g, "")}(targetScope) {`,
      `  if (!targetScope || !targetScope.authorized) {`,
      `    throw new Error("Authorization required before running ${toolName} audit.");`,
      `  }`,
      `  return {`,
      `    bookId: "${id}",`,
      `    tool: "${toolName}",`,
      `    scope: targetScope.host,`,
      `    starterCommand: ${JSON.stringify(basicCmd)},`,
      `    fullCommand: ${JSON.stringify(fullWorkflowCmd)},`,
      `    remediationChecklist: [`,
      `      "Restrict exposed services and close unnecessary ports",`,
      `      "Apply vendor security patches and enforce least privilege",`,
      `      "Verify fix with re-scan and log monitoring"`,
      `    ]`,
      `  };`,
      `}`
    ].join("\n");

    return {
      id,
      number: index + 1,
      title: `${toolName} Complete Handbook`,
      toolName,
      subtitle,
      priceBdt: 1000,
      fullGuide: `Complete start-to-finish technical guide for ${toolName}: architecture overview, environment setup, step-by-step usage commands, output interpretation, real-world lab scenarios, common pitfalls, and hardening/remediation steps. Only unlocked buyers can view and download the full book.`,
      fullCode
    };
  });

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
    showToast(`Downloading ${book.title}...`);
  }

  window.SignalCraftBooks = {
    books: BOOKS,
    renderBooksView: function (rootEl) {
      const cfg = window.SignalCraftState.config.payments;
      const unlocked = (window.SignalCraftState.profile && window.SignalCraftState.profile.unlockedBooks) || [];

      let searchTerm = "";
      let activeOrderBook = null;

      function renderInner() {
        const filtered = BOOKS.filter(
          (b) =>
            b.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            b.toolName.toLowerCase().includes(searchTerm.toLowerCase()) ||
            b.subtitle.toLowerCase().includes(searchTerm.toLowerCase())
        );

        const paymentMethodsHtml = [
          cfg.nagadEnabled
            ? `<div class="card" style="background:#09111e;margin:0;"><strong>Nagad</strong><div class="muted">Number: <code>${cfg.nagadNumber}</code></div><div class="muted">Send Money / Reference with your User ID</div></div>`
            : `<div class="card" style="background:#09111e;margin:0;"><strong>Nagad</strong><div class="muted">Currently Disabled</div></div>`,
          cfg.bkashEnabled
            ? `<div class="card" style="background:#09111e;margin:0;"><strong>bKash</strong><div class="muted">Number: <code>${cfg.bkashNumber}</code></div><div class="muted">Send Money / Reference with your User ID</div></div>`
            : `<div class="card" style="background:#09111e;margin:0;"><strong>bKash</strong><div class="muted">Currently Disabled</div></div>`,
          cfg.bankEnabled
            ? `<div class="card" style="background:#09111e;margin:0;"><strong>Bank Transfer</strong><div class="muted">Bank: ${cfg.bankName || "N/A"}</div><div class="muted">Account: ${cfg.bankAccountTitle || "N/A"} (${cfg.bankAccountNumber || "N/A"})</div><div class="muted">Branch/Routing: ${cfg.bankBranchOrRouting || "N/A"}</div><div class="muted">${cfg.bankInstructions || ""}</div></div>`
            : `<div class="card" style="background:#09111e;margin:0;"><strong>Bank Transfer</strong><div class="muted badge-amber badge">Currently Closed by Admin</div></div>`
        ].join("");

        const booksHtml = filtered
          .map((book) => {
            const isUnlocked = unlocked.includes(book.id);
            return `
              <div class="card" style="margin:0;display:flex;flex-direction:column;justify-content:space-between;">
                <div>
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <span class="badge">#${book.number} • ${book.toolName}</span>
                    <span class="badge ${isUnlocked ? "badge-green" : "badge-amber"}">${isUnlocked ? "UNLOCKED" : "৳" + book.priceBdt}</span>
                  </div>
                  <h3 style="margin-top:10px;">${book.title}</h3>
                  <p class="muted">${book.subtitle}</p>
                </div>

                <div style="margin-top:14px;">
                  ${
                    isUnlocked
                      ? `
                        <p class="muted" style="color:var(--accent-green);margin-bottom:8px;">Full book &amp; complete code unlocked for your account.</p>
                        <button class="btn btn-success" data-download-book="${book.id}" style="width:100%;margin-bottom:8px;">Download Full Book (.TXT)</button>
                        <details>
                          <summary class="btn" style="display:block;text-align:center;">Read Full Guide &amp; All Code</summary>
                          <p class="muted" style="margin-top:8px;">${book.fullGuide}</p>
                          <div class="code-block">${book.fullCode}</div>
                        </details>
                      `
                      : `
                        <p class="muted" style="margin-bottom:8px;">Locked preview: Full step-by-step usage and complete code are unlocked after payment approval in Admin Panel.</p>
                        <button class="btn btn-primary" data-buy-book="${book.id}" style="width:100%;">Buy Book (৳${book.priceBdt})</button>
                      `
                  }
                </div>
              </div>
            `;
          })
          .join("");

        rootEl.innerHTML = `
          <div class="card">
            <h2>Hack Books Store — 60 Ethical Hacking Tool Books</h2>
            <p class="muted">Every book includes complete start-to-finish tool usage and full code once unlocked. Price: ৳1,000 per book.</p>
            <div class="grid-3" style="margin-top:14px;">${paymentMethodsHtml}</div>
          </div>

          <div id="book-payment-modal-area"></div>

          <div class="card">
            <label for="book-search-input">Search Across All 60 Tool Books</label>
            <input type="text" id="book-search-input" value="${searchTerm}" placeholder="Search by tool name (e.g. Nmap, Wireshark, Aircrack-ng, Ghidra)..." />
            <div class="grid-3">${booksHtml}</div>
          </div>
        `;

        document.getElementById("book-search-input").oninput = (e) => {
          searchTerm = e.target.value;
          renderInner();
        };

        rootEl.querySelectorAll("[data-download-book]").forEach((btn) => {
          btn.onclick = () => {
            const b = BOOKS.find((x) => x.id === btn.getAttribute("data-download-book"));
            if (b) triggerBookDownload(b);
          };
        });

        rootEl.querySelectorAll("[data-buy-book]").forEach((btn) => {
          btn.onclick = () => {
            if (!window.SignalCraftState.user) {
              showToast("Please log in first before requesting a book purchase.");
              return;
            }
            activeOrderBook = BOOKS.find((x) => x.id === btn.getAttribute("data-buy-book"));
            renderPaymentForm();
          };
        });

        function renderPaymentForm() {
          const box = document.getElementById("book-payment-modal-area");
          if (!activeOrderBook) {
            box.innerHTML = "";
            return;
          }

          const availableMethods = [];
          if (cfg.nagadEnabled) availableMethods.push(`<option value="Nagad">Nagad (${cfg.nagadNumber})</option>`);
          if (cfg.bkashEnabled) availableMethods.push(`<option value="bKash">bKash (${cfg.bkashNumber})</option>`);
          if (cfg.bankEnabled) availableMethods.push(`<option value="Bank">Bank (${cfg.bankName || "Configured Bank"})</option>`);

          if (!availableMethods.length) {
            box.innerHTML = `<div class="card"><p class="muted">All payment methods are currently disabled by admin.</p></div>`;
            return;
          }

          box.innerHTML = `
            <div class="card" style="border-color:var(--accent-green);">
              <h3>Submit Payment Request — ${activeOrderBook.title} (৳${activeOrderBook.priceBdt})</h3>
              <p class="muted">Your User ID: <code>${window.SignalCraftState.user.uid}</code></p>
              <label for="pay-method-select">Payment Method</label>
              <select id="pay-method-select">${availableMethods.join("")}</select>
              <label for="pay-sender-input">Sender Number / Account Info</label>
              <input type="text" id="pay-sender-input" placeholder="Enter your sending numbe