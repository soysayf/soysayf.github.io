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

- **Set dataset and search from the first event.**

  - `index="botsv1" earliest=0`
    - `index=` → dataset to search
    - `earliest=0` → search from first event
    - Use `index=*` for all indexes
- **Quickly find hosts, IPs, log sources.**

  - Use **Selected Fields** / **Interesting Fields**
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

- **Stats – get counts, sums, averages, etc.**

  ```
  | stats count by srcip    # count occurrences of each srcip
  | stats count by srcip | sort count desc   # most frequent first
  ```

- **Table – display only selected fields.**

  ```
  | table date, time, srcip, dstport, action, msg
  ```

- **Uniq / Dedup – show unique values or remove duplicates.**

  ```
  | table srcip | uniq       # unique IPs
  | table action | dedup action  # remove duplicate actions
  ```

**Alerts**

- **Create Alerts in Splunk.**

  1. Write your search → **Save As → Alert**
  1. Set **Title & Description**
  1. Set **Permissions**: Private / Shared
  1. Choose **Alert Type**: Real-time / Scheduled
  1. Set **Trigger Actions**
**Dashboards**

- **Create a Dashboard in Splunk.**

  1. **Reports First:**
     - Perform a search → **Save As → Report**
     - Use naming convention: `<group>_<object>_<description>`
       e.g., IT_report_FailedLogins

  1. **Add Report to Dashboard:**
     - Go to report → **Add to Dashboard**
     - Set:
       - **Dashboard Title & ID**
       - **Description** (optional)
       - **Permissions** (start as Private)
       - **Panel Title**
       - **Panel Powered By** (inline search or saved report)
  1. **Sharing & Viewing:**
     - Set dashboard as **Home Dashboard** for default view.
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
  - **Use logical operators:**
    - AND → `&&`
    - OR → `||`
    - NOT → `!`
- **Follow streams to see full communication at once instead of individual packets. (HTTP requests → red, responses → blue)**

  - Right-click packet → **Follow > TCP/UDP/SSL/HTTP Stream**
- **Set custom columns to quickly identify packets with specific values.**

  - Right-click a header field → **Apply as Column**
- **Check Protocol Hierarchy to detect unusual protocols (e.g., unexpected FTP traffic) → possible data exfiltration.**

  - Go to the top menu → **Statistics → Protocol Hierarchy**
- **Check Converstations to identify high-volume or suspicious traffic between hosts.**

  Go to the top menu → **Statistics → Conversations**

- **Check Endpoints (More received than sent → likely downloading files) (More sent than received → likely uploading/backing up data)**

  Go to the top menu → **Statistics → Endpoints**

- **Extract files transferred over network.**

  `File → Export Objects → HTTP / SMB / FTP`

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

- **List running programs, PID, memory usage**

  `tasklist`

- **List process name, file path (good for spotting malware locations)**

  `wmic process get description, executablepath`

- **List all system users**

  `net user`

- **List administrator accounts**

  `net localgroup administrators`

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
  - Options you can filter by:
    - Time range
    - Event level
    - Log type
    - Event IDs
    - Keywords
    - Specific users or computers
