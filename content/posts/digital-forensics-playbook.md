---
title: "Digital Forensics Playbook: L Edition"
icon: /img/btl1/page-df.png
date: 2026-12-19
categories: ["notes", "notes-blue-teaming", "btl1-notes"]
tags: ["btl1", "forensics"]
summary: "Identification, preservation, collection, examination and analysis of digital evidence."
---

### Identification

![icon](/img/btl1/c6e8259.png)

> L: Hmm… we must first know the system. The file structure… it will reveal its secrets.  

{{< toggle "Identify a file system of a storage device using FTK Imager." >}}

1. We need to click on File > Add Evidence Item.
   ![screenshot](/img/btl1/02ef97.png)

1. When asked for the source evidence type, we want to select Image File.
   ![screenshot](/img/btl1/e7fa23.png)

1. We’re going to open the file disk2.img, then click Finish.
1. The below GIF shows how you can identify the file system using FTK Imager. The system this image file was taken from is using NTFS.
   ![screenshot](/img/btl1/d38aec.gif)

{{< /toggle >}}

### Preservation

![icon](/img/btl1/c913ac6.png)

> L: Evidence must not be touched carelessly. Hashes… they are the truth.  

{{< toggle "Generate hashes. (Windows)" >}}

- `Get-FileHash <file> -Alogrithm <algorithm>` (Windows Powershell)
{{< /toggle >}}

{{< toggle "Generate hashes. (Linux)" >}}

- `md5sum/sha256sum/sha1sum <file>` (Linux)
  retrieve the hash values of text strings using the command `echo -n <text> | md5sum/sha256sum/sha1sum` (Linux)

{{< /toggle >}}

{{< toggle "Change ownership of a file. (Linux)" >}}

`chown [options] new_owner[:new_group] file(s)`

{{< /toggle >}}

### Collection

![icon](/img/btl1/c0b6909.png)

> L: We gather every trace… every memory… everything the user leaves behind… quietly.  

{{< toggle "Dump memory of a process using Proc Dump. (Windows)" >}}

1. Search for 'PowerShell' in the Start menu, right-click Windows PowerShell, and select Run as Administrator.
1. `Get-Process` / `Get-Process | findstr -I <string>` (Find the PID of the process that you want to dump its memory)
1. Use ProcDump to create a full memory dump of the process. Run the command`.\procdump.exe -ma 1688`
{{< /toggle >}}

{{< toggle "Force-collect browser files from user profiles usingBrowser History Capturer (BHC). (Windows)" >}}

Steps:

1. Select **User Profile**
1. Leave **Browser/Data boxes checked**
1. Click **Capture**
1. Files saved in **Capture folder**
   ![screenshot](/img/btl1/715749.png)

{{< /toggle >}}

{{< toggle "Dump memory using FTK Imager." >}}

1. Open FTK Imager
1. Go to File > Capture Memory.
1. For the Destination path, we can simply set this as the Desktop!
{{< /toggle >}}

{{< toggle "Get a disk image using FTK Imager." >}}

1. Launch FTK Imager
1. File > Create Disk Image
1. We'll be asked to select the Source Evidence Type. (For this example will be a Physical Drive.)
   ![screenshot](/img/btl1/8d2686.png)

1. Select the drive to be imaged. (For this example we want to select the drive that is 21 GB in volume.)
   ![screenshot](/img/btl1/c9bc0a.png)

1. Next, choose the file’s output destination. Click **Add** and set the format to **.E01**, a file type used by forensic analysis tools like **EnCase**.
   ![screenshot](/img/btl1/c0a01a.png)

1. You'll be asked to provide details about the case. (You can  leave this blank, but feel free to fill it out if you want!)
   ![screenshot](/img/btl1/dd5a68.png)

1. And finally, we're asked to select the output location and output filename.
1. After creating the disk image, FTK Imager provides hash values to verify integrity and detect any future tampering or corruption.
   ![screenshot](/img/btl1/84c823.png)

{{< /toggle >}}

{{< toggle "Gollect artifacts using KAPE." >}}

1. Click the toggle box for 'Use Target options’
1. Target source - Click the ... and select the C drive of the host
1. Target destination - Click the ... and select the Desktop, then make a new folder called 'output' and select it
1. Click the Execute button in the bottom right-hand corner!
1. We'll get a warning prompt about overwriting data, we can just click OK. When KAPE has finished you'll see the following window:
1. Close this command prompt, and close gkape. Inside the output folder we can follow the sub-folders to find the artifacts KAPE has retrieved for us.
{{< /toggle >}}

### Examination

![icon](/img/btl1/c12ebec.png)

> L: Look closely… every detail matters. Deleted files… hidden logs… metadata… they all speak.  

{{< toggle "Retrieve metadata. (Windows)" >}}

- Right-click on file → Properties → Details tab → useful information including the author when the file was created, last saved etc.
{{< /toggle >}}

{{< toggle "Retrieve metadata. (Linux)" >}}

- `ls -lisap <file> ` and `stat <file>`
- `exiftool <filename>`
{{< /toggle >}}

{{< toggle "Retrieve deleted files using scalpel. (Linux)" >}}

1. Edit `/etc/scalpel/scalpel.conf` to enable recovery of specific files (e.g., Word or JPG) using a text editor like **nano** or **vim**.
   ![screenshot](/img/btl1/c7913d.gif)

1. **Uncomment the file types you want to recover** by removing the `#` at the start of the relevant lines in the config file. This activates detection for those file types.
1. **Run Scalpel** with:
   ```
   scalpel-o <output_directory> <disk_image_file>
   ```

   - `o <output_directory>` – directory for recovered files (must be empty or new)
   - `<disk_image_file>` – disk image to scan
   - Example:
     ```
     scalpel-o /root/Desktop/ScalpelOutput DiskImage1.img
     ```

     ![screenshot](/img/btl1/7105c0.png)

{{< /toggle >}}

### Analysis

![icon](/img/btl1/c5e055f.png)

> L: Yes… patterns… behavior… timelines… it is all connected. We must see it… clearly.  

{{< toggle "Analyze LNK files Windows File Analyzer. (Windows)" >}}

- LNK files are used by the Windows OS to link one file to another, which is how we can have application shortcuts that work as a redirector
- They can be found at: `C:\Users\$USER$\AppData\Roaming\Microsoft\Windows\Recent`
- To analyze them: Open WFA → File → Analyze Shortcuts → Chooshe the folder → Ok
{{< /toggle >}}

{{< toggle "Analyze Prefetch files PECmd. (Windows)" >}}

- Prefetch files reveal a program’s name, executable path, last run time, and installation date.
- They can be found at: `C:\Windows\Prefetch`
- To analyze them open CMD in the PCEmd.exe folder and run this command: `PCEmd -f “insert path to the prefetch file here”`
{{< /toggle >}}

{{< toggle "Analyze Jump List files using JumpListExplorer. (Windows)" >}}

- Windows Jump Lists store taskbar-pinned app data—file paths, timestamps, and AppIDs—in automaticDestination-ms and customDestination-ms files.
- They can be found at: `C:\Users\% USERNAME%\AppData\ Roaming\Microsoft\Windows\Recent\AutomaticDestinations C:\Users\%USERNAME%\AppData\ Roaming\Microsoft\Windows\Recent\CustomDestinations`
- To analyze them: Open JumpList Explorer → File → Select Jump List files → Open
{{< /toggle >}}

{{< toggle "Analyze captured browser data using Browser History Viewer (BHV).(Windows)" >}}

- Load data via:`File → Load History → Load history captured using BHC`
- **Pane 1 – Data Tabs:** Shows website history, cached images, and cached web pages with URL, title, visit date, visit count, and browser used.
**Pane 2 – Activity Graph:** Displays the number of website visits per month.
**Pane 3 – Filters:** Allows filtering by keyword, date, or browser.
{{< /toggle >}}

{{< toggle "Analyze logon events using Windows Event Viewer. (Windows)" >}}

- **Log Location:**
  `C:\Windows\System32\winevt\Logs\Security.evtx`

- **Key Event IDs**
  - **4624** – Successful logon
  - **4672** – Admin/special logon
  - **4625** – Failed logon
  - **4634** – Logoff
- **Important Fields**
  - **Logon Type** → how login occurred (2=Interactive, 3=Network, 7=Unlock)
  - **Logon ID** → unique session ID (match login ↔ logoff)
  - **Timestamp** → when event occurred
- **4625 Common Failure Codes**
  - **0xC0000064** – User doesn't exist
  - **0xC000006A** – Wrong password
  - **0xC0000072** – Account disabled
  - **0xC0000234** – Account locked
{{< /toggle >}}

{{< toggle "Analyze recycle bin using CMD, RBCmcd and CSVQuickViewer. (Windows)" >}}

- On Windows 10, we can find the Recycle Bin directory for all users located at `C:\$Recycle.Bin`
- We need to use `dir /a` as the folders are hidden by default
  ![screenshot](/img/btl1/97ed0c.png)

- Find SID → username: `wmic useraccount get name,SID`
- Using `dir /a` again, we can list all of the hidden contents. ($R files: deleted files, $I files: metadata)
  ![screenshot](/img/btl1/15850e.png)

- Analyze one file using RBCmd:`RBCmd.exe -f <I-file>`
- Analyze an entire folder using RBCmd: `RBCmd.exe -d . --csv <output_folder>` (The CSV file can be viewed using CSVQuickViewer)
  ![screenshot](/img/btl1/a0c1de.png)

{{< /toggle >}}

{{< toggle "Analyze Passwd and Shadow. (Linux)" >}}

- **/etc/passwd** – public (Readable by all, writable by root)
  - Lists all users: **username, UID, GID, home, shell**
  - Useful to spot hidden/extra accounts
    ![screenshot](/img/btl1/a0bec3.png)

- **/etc/shadow** – private
  - Stores **encrypted passwords** + expiration info
    ![screenshot](/img/btl1/b16f3c.png)

{{< /toggle >}}

{{< toggle "Analyze /var/lib and /var/log. (Linux)" >}}

- **/var/lib/dpkg/status** → lists all installed packages
  - `cat status | grep Package > packages.txt` : quick extraction
- **/var/log** – System & service logs
  - `auth.log` → user logins
  - `btmp` / `faillog` → failed logins
  - `dpkg.log` → package install/removal
  - `cron` → scheduled jobs (potential persistence)
  - `secure` → auth & sudo activity
  - `apache2/access.log` → client IP, resource, method, user-agent, timestamp, response code, file size
{{< /toggle >}}

{{< toggle "Analyze User Files. (Linux)" >}}

- `.bash_history`
  - Location: `~/.bash_history`
  - Stores **user command history**
    ![screenshot](/img/btl1/f2a1cc.png)

- Hidden Files
  - View with: `ls -a`
    ![screenshot](/img/btl1/f68b70.gif)

- Steganography
  - **Hiding data inside other files** (images, metadata).
  - Using cat: `cat image.jpg secret.zip > newimage.jpg` (ZIP inside image)
    ![screenshot](/img/btl1/5d8b22.png)

    ![screenshot](/img/btl1/2eb5f5.png)

  - Using Steghide:
    - `steghide embed -cf image.jpg -ef secret.txt`
      ![screenshot](/img/btl1/8e0806.gif)

    - `steghide extract -sf image.jpg`
      ![screenshot](/img/btl1/f36d5d.gif)

  - Using exiftool:
    - `exiftool -Comment="secret" image.jpg`
      ![screenshot](/img/btl1/40881e.png)

      ![screenshot](/img/btl1/043936.gif)

{{< /toggle >}}

{{< toggle "Analyze memory using the Volatility framework." >}}

1. Identify profile
   - `volatility -f memdump.mem imageinfo`
1. Process Analysis
   - `volatility -f memdump.mem --profile=PROFILE pslist` → list processes
   - `pstree` → process tree
   - `psscan` → hidden/malware processes
   - `psxview` → combines pslist + psscan
   - `procdump -p PID` → dump process to file
   - `cmdline -p PID` → command-line args
1. Network & Timeline
   - `netscan` → active/closed network connections
   - `timeliner` → timeline of events
​
1. Files & Browsing
   - `filescan` → list files in memory
   - `dumpfiles -n --dump-dir=./` → extract files
   - `iehistory` → Internet Explorer/Edge browsing history




​
{{< /toggle >}}

{{< toggle "Analyze memory using the Volatility 3 Workbench GUI." >}}

1. Launch `VolatilityWorkbench.exe`
1. **Browser Image** → select memory dump
   ![screenshot](/img/btl1/13adc9.png)

1. Choose **Platform (OS)** and **command/plugin**
   ![screenshot](/img/btl1/36a710.png)

1. View results → **Copy** or **Save to file**
   ![screenshot](/img/btl1/9af604.png)

{{< /toggle >}}

{{< toggle "Analyze disks using Autopsy." >}}

1. `New Case` → name + base directory
   ![screenshot](/img/btl1/2b5bfe.png)

1. Add **Data Source** → `Disk Image or VM File` (.E01, etc.)
   ![screenshot](/img/btl1/06e266.png)

1. Run **Ingest Modules**:
   - Recent Activity
   - File Type Identification
   - Embedded File Extractor
   - Exif Parser
   - Email Parser
   - Encryption Detection
     ![screenshot](/img/btl1/3cc98e.png)

**Analyzing Results:**

- **Volumes:** check partitions, filesystem, size, allocated/unallocated space
  ![screenshot](/img/btl1/b70d93.gif)

  ![screenshot](/img/btl1/51ec66.png)

- **File Browsing:** browse volume in **read-only mode**
  ![screenshot](/img/btl1/450bd4.png)

- **Web History:** view sites visited, browser, timestamps
  ![screenshot](/img/btl1/dba74b.png)

- **Recycle Bin:** see deleted files, user, deletion time → export for evidence
- **Installed Programs:** identify software + install dates
  ![screenshot](/img/btl1/4df707.png)

- **Accounts > Email:** analyze emails for sender, recipient, timestamp, subject, server IP
  ![screenshot](/img/btl1/ed2b0e.png)

  ![screenshot](/img/btl1/b011f8.png)



{{< /toggle >}}
