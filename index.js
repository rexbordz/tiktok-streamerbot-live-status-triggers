import { ControlEvent, TikTokLiveConnection, WebcastEvent } from 'tiktok-live-connector';
import { StreamerbotClient } from '@streamerbot/client';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { isSea } from 'node:sea';

const appDir = isSea()
  ? dirname(process.execPath)      // SEA build: the folder of your .exe
  : dirname(process.argv[1]);

let config;

try {
  config = JSON.parse(readFileSync(join(appDir, 'config.json'), 'utf8'));
} catch (e) {
  console.error('Failed to load config.json:', e.message);
  process.exit(1);
}

const uniqueId = config.uniqueId;
const validId = typeof uniqueId === 'string' && uniqueId.trim() !== '';
const host = config.host ?? '127.0.0.1';
const port = config.port ?? 8080;
const password = config.password || undefined;   // '' or missing means no password

let isLive = false;
let sbConnected = false;
let pollTimer;

const toastActionId = '39c9b0a4-e9e7-45fa-bf8d-4e1fd549bc2d';
const connection = new TikTokLiveConnection(uniqueId, { processInitialData: false });
const client = new StreamerbotClient({
  host: host,
  port: port,
  password: password,
  onConnect: () => {
    sbConnected = true;
    if (!validId) {
      client.doAction(toastActionId, { type: 'missing-unique-id' })
        .catch(console.error)
        .finally(() => process.exit(1));   // nothing to watch, so exit after notifying
      return;
    }
    toastNotification('Connected', uniqueId);
  },
  onDisconnect: () => {
    if (!sbConnected) return;       // never connected yet, keep retrying
    console.log('Streamer.bot is gone, exiting.');
    process.exit(0);
  },
});

function schedule(ms) {
  clearTimeout(pollTimer);           // never more than one pending poll
  pollTimer = setTimeout(tick, ms);
}

async function tick() {
  try {
    const live = await connection.fetchIsLive();
    if (live) {
      if (!isLive) { isLive = true; onWentLive(); }
      await connection.connect();    // from here STREAM_END tells us when it's over
      return;                        // polling stops while live
    }
    if (isLive) {                    // socket dropped earlier and the stream is now offline
      isLive = false;
      onEnded();
    }
  } catch (e) {
    console.error(e.message);
    if (!isLive) {
      client.doAction(toastActionId, { type: 'invalid-username' });
      process.exit(1);
    }
  }
  schedule(isLive ? 10000 : 3000);   // retry connect slower, poll offline at 3s
}

connection.on(WebcastEvent.STREAM_END, (event) => {
  isLive = false;
  onEnded(event.action);
  connection.disconnect();         // DISCONNECTED below resumes polling
});

connection.on(ControlEvent.DISCONNECTED, () => schedule(3000));

function onWentLive() {
  client.executeCodeTrigger('TikTokStreamOnline', {}).catch(console.error);
  // console.info(`${uniqueId} went LIVE!`);
}

function onEnded(reason = "") {
  client.executeCodeTrigger('TikTokStreamEnd', { reason }).catch(console.error);
  // console.info(`${uniqueId} stream ENDED!`);
}

function toastNotification(status, uniqueId) {
  client.doAction(toastActionId, { type: 'connected', status, uniqueId });
}

if (validId) tick();