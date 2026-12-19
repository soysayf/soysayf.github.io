---
title: "Detection and Response Playbook: All Might Edition"
date: 2026-12-19
categories: ["Notes", "BTL1 Notes"]
tags: ["btl1", "detection"]
summary: "SIEM, network and host investigation with Splunk, Wireshark, CMD, PowerShell and event logs."
---

![pageicon](/img/btl1/page-dr.png)

### SIEM Investigation

![icon](/img/btl1/cacaece.png)

> All Might: “Young hero! A SIEM gathers logs from everywhere so we can search, detect threats, and act quickly. Stay sharp and analyze those events… PLUS ULTRA!”  


#### Splunk

**Search Queries**

- **Speed up large datasets for testing queries.**

  Sampling (1:100)

  ![screenshot](/img/btl1/fb270a.png)

- **Set dataset and search from the first event.**

  - `index="botsv1" earliest=0`
    - `index=` → dataset to search
    - `earliest=0` → search from first event
    - Use `index=*` for all indexes
- **Quickly find hosts, IPs, log sources.**

  - Use **Selected Fields** / **Interesting Fields**
    ![screenshot](/img/btl1/535205.png)

- **Search for a field with a specific value.**

  `search src="10.10.10.50" OR dst="10.10.10.50"`

- **Match any value using wildcards.**

  - `*` → matches anything
  - `search dst="10.10.10.*" # any host in subnet`
- **Refine your search.**

  Combine `AND / OR / NOT` to refine searches.

**Search Commands**

- **Sort – order events by a field.**

  ```
  | sort time asc       # oldest first
  | sort time desc      # newest first
  | sort limit=5 time asc  # first 5 events
  ```

  ![screenshot](/img/btl1/c09cb8.png)

- **Stats – get counts, sums, averages, etc.**

  ```
  | stats count by srcip    # count occurrences of each srcip
  | stats count by srcip | sort count desc   # most frequent first
  ```

  ![screenshot](/img/btl1/0cd24b.png)

  ![screenshot](/img/btl1/6a5c4f.png)

- **Table – display only selected fields.**

  ```
  | table date, time, srcip, dstport, action, msg
  ```

  ![screenshot](/img/btl1/32bdb5.png)

- **Uniq / Dedup – show unique values or remove duplicates.**

  ```
  | table srcip | uniq       # unique IPs
  | table action | dedup action  # remove duplicate actions
  ```

  ![screenshot](/img/btl1/9e9560.png)

  ![screenshot](/img/btl1/593b90.png)

**Alerts**

- **Create Alerts in Splunk.**

  1. Write your search → **Save As → Alert**
     ![screenshot](/img/btl1/0df992.png)

  1. Set **Title & Description**
     ![screenshot](/img/btl1/3f365d.png)

  1. Set **Permissions**: Private / Shared
  1. Choose **Alert Type**: Real-time / Scheduled
  1. Set **Trigger Actions**
     ![screenshot](/img/btl1/a1a023.png)

**Dashboards**

- **Create a Dashboard in Splunk.**

  1. **Reports First:**
     - Perform a search → **Save As → Report**
     - Use naming convention: `<group>_<object>_<description>`
       e.g., IT_report_FailedLogins

       ![screenshot](/img/btl1/975196.png)

  1. **Add Report to Dashboard:**
     - Go to report → **Add to Dashboard**
     - Set:
       - **Dashboard Title & ID**
       - **Description** (optional)
       - **Permissions** (start as Private)
       - **Panel Title**
       ![screenshot](/img/btl1/40aca2.png)

       - **Panel Powered By** (inline search or saved report)
  1. **Sharing & Viewing:**
     - Set dashboard as **Home Dashboard** for default view.
       ![screenshot](/img/btl1/88af9a.png)

---

### Network Investigation

![icon](/img/btl1/cafa9a2.png)

> All Might: “Every packet tells a story! With Wireshark, follow the traffic and uncover suspicious activity before the villains succeed!”  

#### Wireshark

- **Filter packets to control which packets are visible in the packet list.**

  - **Filter by protocol:**
    - `udp` → only UDP packets
    - `http.request` → only HTTP requests
  - **Filter by field values:**
    - `tcp.port == 80` → packets with source or destination port 80
    - `tcp.window_size_value >= 8000` → TCP packets with window size ≥ 8000 bytes
      ![screenshot](/img/btl1/ad8ea6.png)

  - **Use logical operators:**
    - AND → `&&`
    - OR → `||`
    - NOT → `!`
    ![screenshot](/img/btl1/666967.png)

- **Follow streams to see full communication at once instead of individual packets. (HTTP requests → red, responses → blue)**

  - Right-click packet → **Follow > TCP/UDP/SSL/HTTP Stream**
    ![screenshot](/img/btl1/ba2a4d.png)

- **Set custom columns to quickly identify packets with specific values.**

  - Right-click a header field → **Apply as Column**
    ![screenshot](/img/btl1/0b0280.png)

- **Check Protocol Hierarchy to detect unusual protocols (e.g., unexpected FTP traffic) → possible data exfiltration.**

  - Go to the top menu → **Statistics → Protocol Hierarchy**
    ![screenshot](/img/btl1/3316c2.png)

- **Check Converstations to identify high-volume or suspicious traffic between hosts.**

  Go to the top menu → **Statistics → Conversations**

  ![screenshot](/img/btl1/00d01d.png)

- **Check Endpoints (More received than sent → likely downloading files) (More sent than received → likely uploading/backing up data)**

  Go to the top menu → **Statistics → Endpoints**

  ![screenshot](/img/btl1/c756d7.png)

- **Extract files transferred over network.**

  `File → Export Objects → HTTP / SMB / FTP`

  ![screenshot](/img/btl1/d0510d.png)

  ![screenshot](/img/btl1/5e4b2d.png)

- **Convert Wireshark time format.**

  `View → Time Display Format → Date and Time of Day`
​

---

### Host Investigation

![icon](/img/btl1/cb28fac.png)

> All Might: “Inside the system lies the truth! Check logs, processes, and users to expose any intruder hiding within!” ​  

#### CMD and Powershell

**CMD**

- **List IP address, MAC address, DNS server, Hostname**

  `ipconfig /all`

  ![screenshot](/img/btl1/f5fc4a.png)

- **List running programs, PID, memory usage**

  `tasklist`

  ![screenshot](/img/btl1/02f688.png)

- **List process name, file path (good for spotting malware locations)**

  `wmic process get description, executablepath`

  ![screenshot](/img/btl1/86d5cf.png)

- **List all system users**

  `net user`

  ![screenshot](/img/btl1/96889c.png)

- **List administrator accounts**

  `net localgroup administrators`

  ![screenshot](/img/btl1/04585b.png)

- **List all services**

  `sc query | more`

- **List open ports, running porgram using port (Good for detecting backdoors or C2 connections)**

  `netstat -ab`

**Powershell**

- **Network Info**

  `Get-NetIPConfiguration
Get-NetIPAddress`

- **Local Users**

  `Get-LocalUser`

- **Specific user info (Password settings, Account status, Expiration)**

  `Get-LocalUser -Name username | select *`

- **Running Services**

  `Get-Service | Where Status -eq "Running" | Out-GridView`

- **Running Processes**

  - `Get-Process`
  - Group by priority:
`Get-Process | Format-Table -View priority`
  - Detailed process info:
`Get-Process -Id PID | Select *`
- **Scheduled Tasks (Persistence)**

  - `Get-ScheduledTask`
  - Detailed task:
`Get-ScheduledTask -TaskName "TaskName" | Select *`
- **Run DeepBlueCLI without errors**

  1. Run powerhsell as administrator.
  1. `Set-ExecutionPolicy Bypass -Scope CurrentUser`
- **Run DeepBlueCLI on a single `.evtx` file**

  `./DeepBlue.ps1 ../Log1.evtx`

- **Analyze live system logs using DeepBlueCLI**

  - `./DeepBlue.ps1 -log security` (Security log)
  - `./DeepBlue.ps1 -log system` (System log)
#### Windows Event Logs

- **Location**

  - `Windows 2000–2003:
%WinDir%\system32\Config\*.evt`
  - `Windows Vista–Win10 / Server 2008–2019:
%WinDir%\system32\WinEVT\Logs\*.evtx`
- **Viewing Logs (Event Viewer)**

  - `Windows Search → Event Viewer`
  - `Event Viewer
→ Windows Logs
→ Application
→ Security
→ Setup
→ System
→ Forwarded Events`
    ![screenshot](/img/btl1/5db4c6.png)

    ![screenshot](/img/btl1/3ebb1f.png)

- **Main Windows Log Types**

  | Log | Description |
  |---|---|
  | **Application** | Events from applications |
  | **System** | OS events (drivers, startup issues) |
  | **Security** | Login activity, account changes, permissions |
  | **Setup** | Installation events |
  | **Forwarded Events** | Logs sent from other systems |

- **Important Event IDs**

  | Event ID | Meaning |
  |---|---|
  | **4624** | Successful logon |
  | **4672** | Special logon (admin privileges) |
  | **4634** | Logoff |
  | **4647** | User initiated logoff |
  | **5379** | Credential Manager credentials read |

- **Key Event Fields**

  | Field | Meaning |
  |---|---|
  | **Security ID** | User SID |
  | **Account Name** | Username |
  | **Account Domain** | Domain/workgroup |
  | **Logon ID** | Unique session ID |
  | **Timestamp** | Time event occurred |
  | **Computer** | Host that generated event |

- **Creating Custom Views (Filter Events)**

  - `Event Viewer
→ Custom Views
→ Create Custom View`
    ![screenshot](/img/btl1/cf10dc.png)

  - Options you can filter by:
    - Time range
    - Event level
    - Log type
    - Event IDs
    - Keywords
    - Specific users or computers
