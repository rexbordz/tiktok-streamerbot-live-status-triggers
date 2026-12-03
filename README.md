# TikTok Live Status Triggers - Streamer.bot Extension

This extension is a node.js script that gives Streamer.bot custom triggers that detect when a particular user on TikTok goes live and when the livestream ends. You can monitor any users on TikTok just by changing the config of the extension. The script has been bundled as a single exe file that Streamer.bot runs upon launch to make it easier to set up on your device. There's no need to install Node on your PC.

<img width="997" height="637" alt="image" src="https://github.com/user-attachments/assets/fb2ff994-313d-4c33-a4f4-dab70df9ce8b" />

## Installation

 - Download the extension [here](https://github.com/rexbordz/tiktok-streamerbot-live-status-triggers/releases/)
 - Extract the `rexbordz` folder to your Streamer.bot root folder
 - Edit the `config.json` found in `rexbordz/tiktok-sb-live-status-triggers` and add your TikTok username inside the `""` of the uniqueId field

   <img width="230" height="121" alt="image" src="https://github.com/user-attachments/assets/007aaa0d-70d4-4e34-9ea1-60a2a864b06c" />

 - Launch Streamer.bot
 - Turn on WebSocket Server

   <img width="998" height="693" alt="image" src="https://github.com/user-attachments/assets/98aee75b-6448-4a4a-ab57-d8675af7b371" />

 - Import Custom Triggers
    - Copy the latest import code [here](https://github.com/rexbordz/tiktok-streamerbot-live-status-triggers/blob/main/import.sb) 
    - In Streamer.bot, click `Import` and paste the import code
    - Press `Yes`, if prompted to auto-run. Otherwise, you would need to restart Streamer.bot to see the new triggers.
        
      <img width="460" height="161" alt="image" src="https://github.com/user-attachments/assets/d0002eae-c2df-4b9f-87a3-3358f0fb5d97" />

 - You should see this toast notification if the installation process was successful

    <img width="365" height="131" alt="image" src="https://github.com/user-attachments/assets/f92adb4f-a13b-4824-84f7-587211a76c60" />

## Configuration

Here is the explanation of all the fields in the config.json

 - `uniqueId` - TikTok username to monitor

Keep the following untouch unless you know what you're doing

 - `host` - Streamer.bot WebSocket Address
 - `port` - Streamer.bot WebSocket Port
 - `password` - Streamer.bot WebSocket Password

## Dependencies

This extension relies on these two libraries to make it possible to work:

 - [TikTok-Live-Connector](https://github.com/zerodytrash/TikTok-Live-Connector) - for listening to TikTok livestream online/offline events
 - [Streamer.bot Client](https://streamerbot.github.io/client/) - for triggering custom triggers on event detection

## 💝 Donate

Your donations help me create better content and improve stream quality! If you'd like to support my work and see more of it, you can donate through the following:

[![ko-fi](https://ko-fi.com/img/githubbutton_sm.svg)](https://ko-fi.com/M4M3C7R1J)

---

## 📞 Support

For technical support or inquiries, please contact me through my Discord channel:

- <img src="https://github.com/user-attachments/assets/99e66009-11f1-4bcc-a06f-aa5c2f90524a" style="height: 1.5em;"> **[Discord Server](https://discord.gg/cgufFBJKY7)**
