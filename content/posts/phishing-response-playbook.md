---
title: "Break the Genjutsu: Phishing Response Playbook"
date: 2026-12-19
categories: ["Notes", "BTL1 Notes"]
tags: ["btl1", "phishing"]
summary: "A step-by-step playbook for analyzing a phishing email: email, web and file artifacts, then defensive measures."
---

![pageicon](/img/btl1/page-ph.png)

## Email Artifacts

{{< toggle "Brief description of how the email looks, and what it is trying to do." >}}

![icon](/img/btl1/sharingan.gif)

> Open the email and read it quickly. Pick one category and write a short sentence.
>
> - Recon → wants a reply or just says hello (no link, no file)
> - Credential Harvester → asks you to click a link and log in
> - Malicious Attachment → has a file to open and scares you into clicking it
> - Spam → random ads, bitcoin, newsletter or “make money”

{{< /toggle >}}

{{< toggle "What is the sending address?" >}}
{{< /toggle >}}

{{< toggle "What is the subject line?" >}}
{{< /toggle >}}

{{< toggle "Who are the recipients?" >}}

![icon](/img/btl1/sharingan.gif)

> Copy exactly what is in the From, Subject and To lines at the top.

{{< /toggle >}}

{{< toggle "What is the reply-to address? (if present)" >}}

![icon](/img/btl1/sharingan.gif)

> Check full headers for Reply-To. If none, write “none”.

{{< /toggle >}}

{{< toggle "What is the date and time the email was sent? (convert from your timezone to UTC)" >}}

![icon](/img/btl1/sharingan.gif)

> Find the Date line in headers, then use Google “time to UTC converter”.

{{< /toggle >}}

{{< toggle "What is the sending server IP?" >}}

![icon](/img/btl1/sharingan.gif)

> Right-click email → View full headers / message source. Scroll to bottom Received lines and take the first “from” IP.

{{< /toggle >}}

{{< toggle "What is the reverse DNS result of the IP?" >}}

![icon](/img/btl1/sharingan.gif)

> Copy the IP → go to [WhatIsMyIPAddress](https://www.whatismyipaddress.com/reverse-ip) → paste and search.

{{< /toggle >}}

{{< toggle "What analysis have you done?" >}}

![icon](/img/btl1/sharingan.gif)

> Copy the email header → go to [MXToolbox](https://mxtoolbox.com/EmailHeaders.aspx) → paste and analyze. Write what you see.

{{< /toggle >}}

---

## Web Artifacts

{{< toggle "What is the full URL?" >}}

![icon](/img/btl1/sharingan.gif)

> Hover over every blue link (do NOT click) → right-click → Copy link address.

{{< /toggle >}}

{{< toggle "What is the root domain?" >}}

![icon](/img/btl1/sharingan.gif)

> Take only the main part (example: `amazonupdates.sytes.net` → root = `sytes.net`).

{{< /toggle >}}

{{< toggle "What analysis have you done?" >}}

![icon](/img/btl1/sharingan.gif)

> Paste the URL into one or more of these:
>
> - URLScan
> - VirusTotal (URL tab)
> - AbuseIPDB
> - URLHaus
> - URL2PNG (screenshot)
>
> Write what you see.

{{< /toggle >}}

---

## File Artifacts

{{< toggle "What is the full file name, including file type?" >}}

![icon](/img/btl1/sharingan.gif)

> Right-click attachment → Properties → copy the exact name.

{{< /toggle >}}

{{< toggle "What is the SHA256 hash value of the file?" >}}

![icon](/img/btl1/sharingan.gif)

> Save the file safely (sandbox) → go to VirusTotal → File tab → upload → copy the SHA256 number.
>
> Or use the command `Get-FileHash <file> -Algorithm SHA256`

{{< /toggle >}}

{{< toggle "What analysis have you done?" >}}

![icon](/img/btl1/sharingan.gif)

> Import the file into one or more of these:
>
> - Talos Intelligence
> - VirusTotal
> - Joe's Sandbox
> - Hybrid Analysis
>
> Write the result.

{{< /toggle >}}

---

## Defensive Measures

{{< toggle "What defensive measures do you want to take regarding email artifacts?" >}}

![icon](/img/btl1/sharingan.gif)

> - **Sender:** Block if many phishing emails from same address; stop replies too.
> - **Domain:** Block if fully malicious or spamming multiple mailboxes. Avoid big legit domains.
> - **Server IP:** Block only if rogue/compromised server. Rarely used.
> - **Subject line:** Block all emails with same phishing subject to catch multiples.

{{< /toggle >}}

{{< toggle "What defensive measures do you want to take regarding web artifacts?" >}}

![icon](/img/btl1/sharingan.gif)

> - **Malicious domain:** Block entire domain. Employees don’t need it.
> - **Compromised domain (not needed):** Block entire domain. Prevents risk.
> - **Compromised domain (needed):** Block only malicious URL. Keep legit pages accessible.

{{< /toggle >}}

{{< toggle "What defensive measures do you want to take regarding file artifacts?" >}}

![icon](/img/btl1/sharingan.gif)

> - **File hash:** Always block known hash in EDR. SHA256 preferred.
> - **File name:** Only if extremely unique; otherwise use for alerts/watchlists.

{{< /toggle >}}
