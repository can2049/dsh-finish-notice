window.__ModuleLoader__.load({
  id: "dsh-finish-notice",
  factory(require) {
    var module = { exports: {} };
    var exports = module.exports;
"use strict";
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/client.tsx
var client_exports = {};
__export(client_exports, {
  apply: () => apply,
  inject: () => inject
});
module.exports = __toCommonJS(client_exports);

// src/locales.ts
var NS = "finish-notice";
var ZH = {
  "settings.nav": "\u901A\u77E5",
  "settings.intro": "\u4EFB\u52A1\u5B8C\u6210\u6216\u9700\u8981\u4F60\u64CD\u4F5C\u65F6\uFF0C\u901A\u8FC7\u7CFB\u7EDF\u901A\u77E5\u63D0\u9192\u4F60\uFF0C\u5207\u5230\u522B\u7684\u5E94\u7528\u4E5F\u4E0D\u7528\u4E00\u76F4\u76EF\u7740\u9875\u9762\u3002\u7CFB\u7EDF\u901A\u77E5\u4E0D\u53EF\u7528\u65F6\uFF0C\u624D\u4F1A\u5728\u9875\u9762\u53F3\u4E0B\u89D2\u663E\u793A\u964D\u7EA7\u5361\u7247\u3002\u504F\u597D\u53EA\u4FDD\u5B58\u5728\u5F53\u524D\u6D4F\u89C8\u5668\u3002",
  "settings.section.behaviour": "\u63D0\u9192\u5185\u5BB9",
  "settings.section.timing": "\u4F55\u65F6\u63D0\u9192",
  "settings.section.channel": "\u63D0\u9192\u65B9\u5F0F",
  "settings.toggle.enabled": "\u542F\u7528\u63D0\u9192",
  "settings.toggle.enabled.hint": "\u5173\u95ED\u540E\u4E0D\u518D\u53D1\u9001\u4EFB\u52A1\u63D0\u9192\uFF1B\u6D4B\u8BD5\u63D0\u9192\u4ECD\u7136\u53EF\u7528\u3002",
  "settings.toggle.turnEnd": "\u4EFB\u52A1\u5B8C\u6210\u65F6\u63D0\u9192",
  "settings.toggle.turnEnd.hint": "\u4E00\u8F6E\u4EFB\u52A1\u7ED3\u675F\u65F6\u63D0\u9192\u3002",
  "settings.toggle.interaction": "\u9700\u8981\u4F60\u64CD\u4F5C\u65F6\u63D0\u9192",
  "settings.toggle.interaction.hint": "Agent \u8BF7\u6C42\u5BA1\u6279\u6216\u63D0\u51FA\u95EE\u9898\u65F6\u63D0\u9192\u3002",
  "settings.toggle.error": "\u4EFB\u52A1\u51FA\u9519\u65F6\u63D0\u9192",
  "settings.toggle.error.hint": "\u4EFB\u52A1\u5F02\u5E38\u5931\u8D25\u65F6\u989D\u5916\u63D0\u9192\u3002",
  "settings.toggle.onlyWhenBackground": "\u4EC5\u5728\u7A97\u53E3\u4E0D\u5728\u524D\u53F0\u65F6\u63D0\u9192",
  "settings.toggle.onlyWhenBackground.hint": "\u5173\u95ED\u540E\uFF0C\u6B63\u5728\u770B DSH \u65F6\u4E5F\u4F1A\u63D0\u9192\u3002",
  "settings.toggle.sound": "\u63D0\u793A\u97F3",
  "settings.toggle.sound.hint": "\u7CFB\u7EDF\u901A\u77E5\u65E0\u6CD5\u663E\u793A\u65F6\uFF0C\u64AD\u653E\u4E00\u58F0\u77ED\u63D0\u793A\u97F3\u3002",
  "settings.permission.label": "\u7CFB\u7EDF\u901A\u77E5",
  "settings.permission.granted": "\u5DF2\u5F00\u542F\u3002\u7A97\u53E3\u5728\u540E\u53F0\u65F6\u4F1A\u5F39\u51FA\u7CFB\u7EDF\u901A\u77E5\uFF0C\u70B9\u51FB\u53EF\u56DE\u5230\u5BF9\u5E94\u4F1A\u8BDD\u3002",
  "settings.permission.denied": "\u5DF2\u88AB\u6D4F\u89C8\u5668\u62D2\u7EDD\u3002\u8BF7\u5728\u5730\u5740\u680F\u7684\u7F51\u7AD9\u8BBE\u7F6E\u91CC\u6062\u590D\u901A\u77E5\u6743\u9650\u540E\u5237\u65B0\u9875\u9762\u3002",
  "settings.permission.default": "\u672A\u5F00\u542F\u3002\u5F00\u542F\u540E\u5373\u4F7F\u5207\u5230\u522B\u7684\u5E94\u7528\u4E5F\u80FD\u6536\u5230\u63D0\u9192\u3002",
  "settings.permission.unsupported": "\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u7CFB\u7EDF\u901A\u77E5\uFF0C\u5C06\u53EA\u663E\u793A\u9875\u9762\u5185\u6D6E\u5C42\u3002",
  "settings.permission.enable": "\u5F00\u542F\u7CFB\u7EDF\u901A\u77E5",
  "settings.permission.requesting": "\u6B63\u5728\u8BF7\u6C42\u2026",
  "settings.test": "\u53D1\u9001\u6D4B\u8BD5\u63D0\u9192",
  "settings.test.hint": "\u7ACB\u5373\u53D1\u9001\u4E00\u6761\u63D0\u9192\uFF0C\u7528\u6765\u786E\u8BA4\u6D4F\u89C8\u5668\u6743\u9650\u4E0E\u63D0\u793A\u97F3\u662F\u5426\u6B63\u5E38\u3002",
  "settings.test.sent": "\u5DF2\u53D1\u9001\u3002\u5DF2\u6388\u6743\u65F6\u901A\u77E5\u4E2D\u5FC3\u4E5F\u4F1A\u51FA\u73B0\u540C\u4E00\u6761\u63D0\u9192\uFF1B\u4E0B\u9762\u662F\u5B83\u7684\u6837\u5F0F\u3002",
  "notice.turnEnd.title": "\u4EFB\u52A1\u5B8C\u6210",
  "notice.turnEnd.body": "\u300C{title}\u300D\u5DF2\u5B8C\u6210 \xB7 {time}",
  "notice.approval.title": "\u7B49\u5F85\u4F60\u7684\u786E\u8BA4",
  "notice.approval.body": "\u300C{title}\u300D\u8BF7\u6C42\u6267\u884C {tool} \xB7 {time}",
  "notice.question.title": "\u7B49\u5F85\u4F60\u7684\u56DE\u7B54",
  "notice.question.body": "\u300C{title}\u300D\u63D0\u51FA\u4E86\u4E00\u4E2A\u95EE\u9898 \xB7 {time}",
  "notice.planReview.title": "\u7B49\u5F85\u4F60\u5BA1\u67E5\u8BA1\u5212",
  "notice.planReview.body": "\u300C{title}\u300D\u63D0\u4EA4\u4E86\u8BA1\u5212\uFF0C\u7B49\u5F85\u4F60\u7684\u786E\u8BA4 \xB7 {time}",
  "notice.error.title": "\u4EFB\u52A1\u51FA\u9519",
  "notice.error.body": "\u300C{title}\u300D\uFF1A{message} \xB7 {time}",
  "notice.welcome.title": "\u63D0\u9192\u5DF2\u5F00\u542F",
  "notice.welcome.body": "\u4EFB\u52A1\u5B8C\u6210\u6216\u9700\u8981\u4F60\u64CD\u4F5C\u65F6\u4F1A\u63D0\u9192\u4F60\u3002\u5230\u300C\u8BBE\u7F6E \u2192 \u901A\u77E5\u300D\u5F00\u542F\u7CFB\u7EDF\u901A\u77E5\uFF0C\u5207\u5230\u522B\u7684\u5E94\u7528\u4E5F\u80FD\u6536\u5230\u3002",
  "notice.test.title": "\u6D4B\u8BD5\u63D0\u9192",
  "notice.test.body": "\u4EFB\u52A1\u5B8C\u6210\u6216\u9700\u8981\u4F60\u64CD\u4F5C\u65F6\uFF0C\u6211\u4F1A\u5728\u8FD9\u91CC\u63D0\u9192\u4F60\u3002",
  "toast.close": "\u5173\u95ED\u63D0\u9192",
  "toast.open": "\u6253\u5F00\u4F1A\u8BDD",
  "toast.permission.off": "\u7CFB\u7EDF\u901A\u77E5\u672A\u5F00\u542F",
  "toast.permission.enable": "\u5F00\u542F\u7CFB\u7EDF\u901A\u77E5",
  "toast.permission.blocked": "\u6D4F\u89C8\u5668\u5DF2\u62D2\u7EDD\u901A\u77E5\u6743\u9650",
  "toast.permission.unsupported": "\u5F53\u524D\u73AF\u5883\u4E0D\u652F\u6301\u7CFB\u7EDF\u901A\u77E5"
};
var EN = {
  "settings.nav": "Notifications",
  "settings.intro": "Reminders arrive as system notifications when a task finishes or the agent needs you, so you can work elsewhere. Only when system notifications are unavailable does a card appear in the page corner. Preferences stay in this browser.",
  "settings.section.behaviour": "What to notify",
  "settings.section.timing": "When to notify",
  "settings.section.channel": "How to notify",
  "settings.toggle.enabled": "Enable reminders",
  "settings.toggle.enabled.hint": "Turns task reminders off; a test reminder still works.",
  "settings.toggle.turnEnd": "When a task finishes",
  "settings.toggle.turnEnd.hint": "Remind me when a turn completes.",
  "settings.toggle.interaction": "When the agent needs me",
  "settings.toggle.interaction.hint": "Remind me for approval requests and questions.",
  "settings.toggle.error": "When a task fails",
  "settings.toggle.error.hint": "Also remind me when a task ends with an error.",
  "settings.toggle.onlyWhenBackground": "Only when the window is in the background",
  "settings.toggle.onlyWhenBackground.hint": "When off, reminders appear even while you are watching DSH.",
  "settings.toggle.sound": "Chime",
  "settings.toggle.sound.hint": "Play a short chime when a system notification cannot be shown.",
  "settings.permission.label": "System notifications",
  "settings.permission.granted": "On. Background windows show a system notification; click it to open that session.",
  "settings.permission.denied": "Blocked by the browser. Restore notification permission in the site settings, then reload the page.",
  "settings.permission.default": "Off. Turn it on to be reminded while you are in another app.",
  "settings.permission.unsupported": "System notifications are unavailable here, so reminders appear in the page only.",
  "settings.permission.enable": "Turn on system notifications",
  "settings.permission.requesting": "Requesting\u2026",
  "settings.test": "Send a test reminder",
  "settings.test.hint": "Sends one reminder now, to check the browser permission and the chime.",
  "settings.test.sent": "Sent. The notification center shows the same reminder when permission is granted; this is how it looks.",
  "notice.turnEnd.title": "Task finished",
  "notice.turnEnd.body": "\u201C{title}\u201D finished \xB7 {time}",
  "notice.approval.title": "Waiting for your approval",
  "notice.approval.body": "\u201C{title}\u201D wants to run {tool} \xB7 {time}",
  "notice.question.title": "Waiting for your answer",
  "notice.question.body": "\u201C{title}\u201D asked a question \xB7 {time}",
  "notice.planReview.title": "Waiting for your review",
  "notice.planReview.body": "\u201C{title}\u201D submitted a plan for review \xB7 {time}",
  "notice.error.title": "Task failed",
  "notice.error.body": "\u201C{title}\u201D: {message} \xB7 {time}",
  "notice.welcome.title": "Reminders are on",
  "notice.welcome.body": "I will remind you when a task finishes or needs you. Turn on system notifications in Settings > Notifications to hear about them from another app.",
  "notice.test.title": "Test reminder",
  "notice.test.body": "I will remind you here when a task finishes or needs you.",
  "toast.close": "Dismiss reminder",
  "toast.open": "Open session",
  "toast.permission.off": "System notifications are off",
  "toast.permission.enable": "Turn on notifications",
  "toast.permission.blocked": "Notifications are blocked by the browser",
  "toast.permission.unsupported": "System notifications are unavailable here"
};

// src/notices.ts
function createNoticeStore(limit) {
  let items = [];
  const listeners = /* @__PURE__ */ new Set();
  const publish = () => {
    for (const listener of [...listeners]) {
      try {
        listener();
      } catch (error) {
        console.warn("[dsh-finish-notice] notice listener failed:", error);
      }
    }
  };
  return {
    getSnapshot: () => items,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    push: (notice) => {
      items = [notice, ...items.filter((item) => item.id !== notice.id)].slice(0, limit);
      publish();
    },
    dismiss: (id) => {
      if (!items.some((item) => item.id === id)) return;
      items = items.filter((item) => item.id !== id);
      publish();
    }
  };
}

// src/settings.ts
var DEFAULT_SETTINGS = Object.freeze({
  enabled: true,
  onTurnEnd: true,
  onInteraction: true,
  onError: false,
  onlyWhenBackground: true,
  sound: true
});
var SETTING_KEYS = [
  "enabled",
  "onTurnEnd",
  "onInteraction",
  "onError",
  "onlyWhenBackground",
  "sound"
];
var STORAGE_KEY = "dsh-finish-notice/settings.v1";
function normalizeSettings(raw) {
  const next = { ...DEFAULT_SETTINGS };
  if (raw === null || typeof raw !== "object" || Array.isArray(raw)) return next;
  const record = raw;
  for (const key of SETTING_KEYS) {
    const value = record[key];
    if (typeof value === "boolean") next[key] = value;
  }
  return next;
}
function readSettings(storage) {
  if (storage === void 0) return { ...DEFAULT_SETTINGS };
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (raw === null) return { ...DEFAULT_SETTINGS };
    return normalizeSettings(JSON.parse(raw));
  } catch (error) {
    console.warn("[dsh-finish-notice] cannot read notification settings:", error);
    return { ...DEFAULT_SETTINGS };
  }
}
function writeSettings(storage, settings) {
  if (storage === void 0) return;
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(settings));
  } catch (error) {
    console.warn("[dsh-finish-notice] cannot save notification settings:", error);
  }
}
function createSettingsStore(storage) {
  let value = readSettings(storage);
  const listeners = /* @__PURE__ */ new Set();
  const publish = () => {
    for (const listener of [...listeners]) {
      try {
        listener();
      } catch (error) {
        console.warn("[dsh-finish-notice] settings listener failed:", error);
      }
    }
  };
  return {
    getSnapshot: () => value,
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    patch: (key, next) => {
      if (value[key] === next) return;
      value = { ...value, [key]: next };
      writeSettings(storage, value);
      publish();
    },
    reset: () => {
      value = { ...DEFAULT_SETTINGS };
      writeSettings(storage, value);
      publish();
    },
    persist: () => {
      writeSettings(storage, value);
    }
  };
}

// src/platform.ts
function currentPermission() {
  try {
    if (typeof window === "undefined" || typeof window.Notification === "undefined") return "unsupported";
    const permission = window.Notification.permission;
    return permission === "granted" || permission === "denied" || permission === "default" ? permission : "default";
  } catch {
    return "unsupported";
  }
}
function requestPermission() {
  try {
    if (typeof window === "undefined" || typeof window.Notification === "undefined") {
      return Promise.resolve("unsupported");
    }
    return Promise.resolve(window.Notification.requestPermission()).then(
      () => currentPermission(),
      () => currentPermission()
    );
  } catch {
    return Promise.resolve(currentPermission());
  }
}
function pageIsActive() {
  try {
    if (typeof document === "undefined") return false;
    if (document.visibilityState !== "visible") return false;
    return typeof document.hasFocus === "function" ? document.hasFocus() : true;
  } catch {
    return false;
  }
}
function audioConstructor() {
  if (typeof window === "undefined") return void 0;
  const ctor = window.AudioContext ?? window.webkitAudioContext;
  return typeof ctor === "function" ? ctor : void 0;
}
function createChime() {
  let context;
  const play = () => {
    try {
      const Ctor = audioConstructor();
      if (Ctor === void 0) return;
      context = context ?? new Ctor();
      if (context.state === "suspended") void context.resume();
      const start = context.currentTime;
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = "sine";
      oscillator.frequency.setValueAtTime(880, start);
      oscillator.frequency.setValueAtTime(1174.66, start + 0.12);
      gain.gain.setValueAtTime(1e-4, start);
      gain.gain.exponentialRampToValueAtTime(0.07, start + 0.02);
      gain.gain.exponentialRampToValueAtTime(1e-4, start + 0.3);
      oscillator.connect(gain);
      gain.connect(context.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.32);
    } catch (error) {
      console.warn("[dsh-finish-notice] cannot play the chime:", error);
    }
  };
  const dispose = () => {
    const current = context;
    context = void 0;
    if (current === void 0) return;
    try {
      void current.close();
    } catch {
    }
  };
  return { play, dispose };
}

// src/components/NoticeStack.tsx
var React = __toESM(require("react"), 1);

// src/styles.ts
var CSS = `
.dsh-finish-notice-stack {
  position: fixed;
  right: 16px;
  bottom: 16px;
  z-index: 900;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: min(360px, calc(100vw - 32px));
  pointer-events: none;
}
.dsh-finish-notice-toast {
  pointer-events: auto;
  display: flex;
  flex-direction: column;
  gap: 6px;
  box-sizing: border-box;
  width: 100%;
  padding: 10px 8px 10px 14px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-overlay);
  box-shadow: var(--dsw-elevation-prominent);
  color: var(--dsw-alias-label-primary);
  animation: dsh-finish-notice-in 160ms ease-out;
}
.dsh-finish-notice-toastRow {
  display: flex;
  align-items: flex-start;
  gap: 8px;
}
@keyframes dsh-finish-notice-in {
  from { opacity: 0; transform: translateY(6px); }
  to { opacity: 1; transform: none; }
}
@media (prefers-reduced-motion: reduce) {
  .dsh-finish-notice-toast { animation: none; }
}
.dsh-finish-notice-toastBody,
.dsh-finish-notice-toastBodyStatic {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
  padding: 0;
  border: 0;
  background: none;
  font: inherit;
  color: inherit;
  text-align: left;
  border-radius: var(--dsw-radius-sm);
}
.dsh-finish-notice-toastBody { cursor: pointer; }
.dsh-finish-notice-toastBody:hover .dsh-finish-notice-toastTitle { color: var(--dsw-alias-brand-text); }
.dsh-finish-notice-toastTitle { font-size: 13px; font-weight: 500; line-height: 18px; }
.dsh-finish-notice-toastText {
  font-size: 12px;
  line-height: 17px;
  color: var(--dsw-alias-label-secondary);
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
}
.dsh-finish-notice-toastClose {
  flex: none;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  padding: 0;
  border: 0;
  border-radius: var(--dsw-radius-sm);
  background: none;
  color: var(--dsw-alias-label-tertiary);
  font-size: 14px;
  line-height: 20px;
  cursor: pointer;
}
.dsh-finish-notice-toastClose:hover { background: var(--dsw-alias-interactive-bg-hover); color: var(--dsw-alias-label-primary); }
.dsh-finish-notice-perm {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  padding-top: 6px;
  border-top: 0.5px solid var(--dsw-alias-border-l1);
}
.dsh-finish-notice-permText {
  font-size: 12px;
  line-height: 17px;
  color: var(--dsw-alias-label-tertiary);
}
.dsh-finish-notice-permAction {
  height: 24px;
  padding: 0 10px;
  border: 0.5px solid transparent;
  border-radius: var(--dsw-radius-sm);
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-on-color);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.dsh-finish-notice-permAction:hover { background: var(--dsw-alias-button-primary-hover); }
.dsh-finish-notice-toastBody:focus-visible,
.dsh-finish-notice-toastClose:focus-visible,
.dsh-finish-notice-permAction:focus-visible,
.dsh-finish-notice-switch:focus-visible,
.dsh-finish-notice-button:focus-visible {
  outline: var(--dsw-focus-ring-width) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}

.dsh-finish-notice-settings {
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 720px;
  color: var(--dsw-alias-label-primary);
}
.dsh-finish-notice-title {
  margin: 0;
  font-size: 16px;
  line-height: 24px;
  font-weight: 500;
  color: var(--dsw-alias-label-primary);
}
.dsh-finish-notice-intro {
  margin: 0;
  font-size: 14px;
  line-height: 22px;
  color: var(--dsw-alias-label-secondary);
}
.dsh-finish-notice-group { display: flex; flex-direction: column; gap: 2px; }
.dsh-finish-notice-groupHead {
  margin: 4px 0 2px;
  font-size: 12px;
  font-weight: 500;
  line-height: 18px;
  color: var(--dsw-alias-label-tertiary);
}
.dsh-finish-notice-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 8px 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.dsh-finish-notice-row:last-child { border-bottom: 0; }
.dsh-finish-notice-row.is-disabled { opacity: 0.55; }
.dsh-finish-notice-rowMain { display: flex; flex-direction: column; gap: 2px; min-width: 0; }
.dsh-finish-notice-rowLabel { font-size: 14px; line-height: 22px; color: var(--dsw-alias-label-primary); }
.dsh-finish-notice-rowHint { font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
.dsh-finish-notice-switch {
  flex: none;
  position: relative;
  box-sizing: border-box;
  width: 36px;
  height: 20px;
  padding: 0;
  border: 0;
  border-radius: 10px;
  background: var(--dsw-alias-bg-layer-3);
  cursor: pointer;
  transition: background 120ms ease;
}
@media (prefers-reduced-motion: reduce) { .dsh-finish-notice-switch { transition: none; } }
.dsh-finish-notice-switch[aria-checked="true"] { background: var(--dsw-alias-button-primary-fill); }
.dsh-finish-notice-switch[disabled] { opacity: 0.6; cursor: default; }
.dsh-finish-notice-switchKnob {
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--dsw-alias-switch-thumb);
  transition: transform 120ms ease;
}
@media (prefers-reduced-motion: reduce) { .dsh-finish-notice-switchKnob { transition: none; } }
.dsh-finish-notice-switch[aria-checked="true"] .dsh-finish-notice-switchKnob { transform: translateX(16px); }
.dsh-finish-notice-status { margin: 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
.dsh-finish-notice-actions { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }
.dsh-finish-notice-button {
  box-sizing: border-box;
  height: 28px;
  padding: 0 12px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md);
  background: var(--dsw-alias-button-elevated-fill);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  cursor: pointer;
}
.dsh-finish-notice-button:hover { background: var(--dsw-alias-interactive-bg-hover); }
.dsh-finish-notice-button[disabled] { opacity: 0.6; cursor: default; }
.dsh-finish-notice-button--primary {
  border-color: transparent;
  background: var(--dsw-alias-button-primary-fill);
  color: var(--dsw-alias-label-on-color);
}
.dsh-finish-notice-button--primary:hover { background: var(--dsw-alias-button-primary-hover); }
.dsh-finish-notice-preview { display: flex; flex-direction: column; gap: 6px; }
.dsh-finish-notice-previewLabel { margin: 0; font-size: 12px; line-height: 18px; color: var(--dsw-alias-label-tertiary); }
.dsh-finish-notice-previewCard {
  display: flex;
  flex-direction: column;
  gap: 2px;
  box-sizing: border-box;
  max-width: 360px;
  padding: 10px 14px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-bg-overlay);
  box-shadow: var(--dsw-elevation-prominent);
  color: var(--dsw-alias-label-primary);
}
`;

// src/components/NoticeStack.tsx
function NoticeStack(props) {
  const { t, notices, onOpen, onEnable } = props;
  const items = React.useSyncExternalStore(notices.subscribe, notices.getSnapshot, notices.getSnapshot);
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("style", null, CSS), /* @__PURE__ */ React.createElement(
    "div",
    {
      className: "dsh-finish-notice-stack",
      role: "status",
      "aria-live": "polite",
      style: { pointerEvents: "none" }
    },
    items.map((notice) => /* @__PURE__ */ React.createElement(
      Toast,
      {
        key: notice.id,
        notice,
        t,
        onDismiss: notices.dismiss,
        onOpen,
        onEnable
      }
    ))
  ));
}
function Toast({ notice, t, onDismiss, onOpen, onEnable }) {
  const pauseRef = React.useRef(() => {
  });
  const resumeRef = React.useRef(() => {
  });
  React.useEffect(() => {
    const ttl = notice.ttlMs;
    if (ttl === void 0) return;
    let timer;
    let remaining = ttl;
    let since = 0;
    let hovering = false;
    const stop = () => {
      if (timer === void 0) return;
      window.clearTimeout(timer);
      timer = void 0;
    };
    const start = () => {
      if (timer !== void 0 || hovering) return;
      if (document.visibilityState !== "visible") return;
      since = Date.now();
      timer = window.setTimeout(() => {
        onDismiss(notice.id);
      }, remaining);
    };
    const pause = () => {
      if (timer === void 0) return;
      stop();
      remaining = Math.max(0, remaining - (Date.now() - since));
    };
    const onVisibility = () => {
      if (document.visibilityState === "visible") start();
      else pause();
    };
    pauseRef.current = () => {
      hovering = true;
      pause();
    };
    resumeRef.current = () => {
      hovering = false;
      start();
    };
    start();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [notice.id, notice.ttlMs, onDismiss]);
  const content = /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "dsh-finish-notice-toastTitle" }, notice.title), /* @__PURE__ */ React.createElement("span", { className: "dsh-finish-notice-toastText" }, notice.body));
  const clickable = notice.sessionId !== void 0;
  return /* @__PURE__ */ React.createElement(
    "div",
    {
      className: "dsh-finish-notice-toast",
      onMouseEnter: () => {
        pauseRef.current();
      },
      onMouseLeave: () => {
        resumeRef.current();
      },
      onFocus: () => {
        pauseRef.current();
      },
      onBlur: () => {
        resumeRef.current();
      }
    },
    /* @__PURE__ */ React.createElement("div", { className: "dsh-finish-notice-toastRow" }, clickable ? /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "dsh-finish-notice-toastBody",
        title: t("toast.open"),
        onClick: () => {
          onOpen(notice);
          onDismiss(notice.id);
        }
      },
      content
    ) : /* @__PURE__ */ React.createElement("div", { className: "dsh-finish-notice-toastBodyStatic" }, content), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "dsh-finish-notice-toastClose",
        "aria-label": t("toast.close"),
        title: t("toast.close"),
        onClick: () => {
          onDismiss(notice.id);
        }
      },
      "\xD7"
    )),
    notice.permission === void 0 ? null : /* @__PURE__ */ React.createElement("div", { className: "dsh-finish-notice-perm" }, /* @__PURE__ */ React.createElement("span", { className: "dsh-finish-notice-permText" }, notice.permission === "default" ? t("toast.permission.off") : notice.permission === "denied" ? t("toast.permission.blocked") : t("toast.permission.unsupported")), notice.permission === "default" ? /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "dsh-finish-notice-permAction",
        onClick: () => {
          onEnable(notice);
        }
      },
      t("toast.permission.enable")
    ) : null)
  );
}

// src/components/SettingsSection.tsx
var React2 = __toESM(require("react"), 1);
var CONTENT_ROWS = [
  { key: "enabled", label: "settings.toggle.enabled", hint: "settings.toggle.enabled.hint" },
  { key: "onTurnEnd", label: "settings.toggle.turnEnd", hint: "settings.toggle.turnEnd.hint" },
  { key: "onInteraction", label: "settings.toggle.interaction", hint: "settings.toggle.interaction.hint" },
  { key: "onError", label: "settings.toggle.error", hint: "settings.toggle.error.hint" }
];
function SettingsSection(props) {
  const { t, settings, sendTest } = props;
  const current = React2.useSyncExternalStore(settings.subscribe, settings.getSnapshot, settings.getSnapshot);
  const [permission, setPermission] = React2.useState(() => currentPermission());
  const [requesting, setRequesting] = React2.useState(false);
  const [tested, setTested] = React2.useState(null);
  React2.useEffect(() => {
    setPermission(currentPermission());
  }, []);
  const enable = () => {
    if (requesting) return;
    setRequesting(true);
    void requestPermission().then((result) => {
      setPermission(result);
      setRequesting(false);
    });
  };
  const send = () => {
    setTested(sendTest());
  };
  const gated = !current.enabled;
  return /* @__PURE__ */ React2.createElement("section", { className: "dsh-finish-notice-settings" }, /* @__PURE__ */ React2.createElement("style", null, CSS), /* @__PURE__ */ React2.createElement("h2", { className: "dsh-finish-notice-title" }, t("settings.nav")), /* @__PURE__ */ React2.createElement("p", { className: "dsh-finish-notice-intro" }, t("settings.intro")), /* @__PURE__ */ React2.createElement("div", { className: "dsh-finish-notice-group" }, /* @__PURE__ */ React2.createElement("h3", { className: "dsh-finish-notice-groupHead" }, t("settings.section.behaviour")), CONTENT_ROWS.map((row) => /* @__PURE__ */ React2.createElement(
    SettingRow,
    {
      key: row.key,
      label: t(row.label),
      hint: t(row.hint),
      checked: current[row.key] === true,
      disabled: row.key === "enabled" ? false : gated,
      onToggle: (value) => {
        settings.patch(row.key, value);
      }
    }
  ))), /* @__PURE__ */ React2.createElement("div", { className: "dsh-finish-notice-group" }, /* @__PURE__ */ React2.createElement("h3", { className: "dsh-finish-notice-groupHead" }, t("settings.section.timing")), /* @__PURE__ */ React2.createElement(
    SettingRow,
    {
      label: t("settings.toggle.onlyWhenBackground"),
      hint: t("settings.toggle.onlyWhenBackground.hint"),
      checked: current.onlyWhenBackground === true,
      disabled: gated,
      onToggle: (value) => {
        settings.patch("onlyWhenBackground", value);
      }
    }
  )), /* @__PURE__ */ React2.createElement("div", { className: "dsh-finish-notice-group" }, /* @__PURE__ */ React2.createElement("h3", { className: "dsh-finish-notice-groupHead" }, t("settings.section.channel")), /* @__PURE__ */ React2.createElement(
    SettingRow,
    {
      label: t("settings.toggle.sound"),
      hint: t("settings.toggle.sound.hint"),
      checked: current.sound === true,
      disabled: gated,
      onToggle: (value) => {
        settings.patch("sound", value);
      }
    }
  ), /* @__PURE__ */ React2.createElement("div", { className: "dsh-finish-notice-row" }, /* @__PURE__ */ React2.createElement("div", { className: "dsh-finish-notice-rowMain" }, /* @__PURE__ */ React2.createElement("span", { className: "dsh-finish-notice-rowLabel" }, t("settings.permission.label")), /* @__PURE__ */ React2.createElement("span", { className: "dsh-finish-notice-status", role: "status", "aria-live": "polite" }, permissionText(permission, t))))), /* @__PURE__ */ React2.createElement("div", { className: "dsh-finish-notice-actions" }, permission === "default" ? /* @__PURE__ */ React2.createElement(
    "button",
    {
      type: "button",
      className: "dsh-finish-notice-button dsh-finish-notice-button--primary",
      disabled: requesting,
      onClick: enable
    },
    requesting ? t("settings.permission.requesting") : t("settings.permission.enable")
  ) : null, /* @__PURE__ */ React2.createElement("button", { type: "button", className: "dsh-finish-notice-button", onClick: send }, t("settings.test")), /* @__PURE__ */ React2.createElement("span", { className: "dsh-finish-notice-status" }, t("settings.test.hint"))), tested === null ? null : /* @__PURE__ */ React2.createElement("div", { className: "dsh-finish-notice-preview", role: "status", "aria-live": "polite" }, /* @__PURE__ */ React2.createElement("p", { className: "dsh-finish-notice-previewLabel" }, t("settings.test.sent")), /* @__PURE__ */ React2.createElement("div", { className: "dsh-finish-notice-previewCard" }, /* @__PURE__ */ React2.createElement("span", { className: "dsh-finish-notice-toastTitle" }, tested.title), /* @__PURE__ */ React2.createElement("span", { className: "dsh-finish-notice-toastText" }, tested.body))));
}
function SettingRow(props) {
  const disabled = props.disabled === true;
  return /* @__PURE__ */ React2.createElement("div", { className: disabled ? "dsh-finish-notice-row is-disabled" : "dsh-finish-notice-row" }, /* @__PURE__ */ React2.createElement("div", { className: "dsh-finish-notice-rowMain" }, /* @__PURE__ */ React2.createElement("span", { className: "dsh-finish-notice-rowLabel" }, props.label), /* @__PURE__ */ React2.createElement("span", { className: "dsh-finish-notice-rowHint" }, props.hint)), /* @__PURE__ */ React2.createElement(
    "button",
    {
      type: "button",
      role: "switch",
      "aria-checked": props.checked ? "true" : "false",
      "aria-label": props.label,
      className: "dsh-finish-notice-switch",
      disabled,
      onClick: () => {
        props.onToggle(!props.checked);
      }
    },
    /* @__PURE__ */ React2.createElement("span", { className: "dsh-finish-notice-switchKnob" })
  ));
}
function permissionText(permission, t) {
  if (permission === "granted") return t("settings.permission.granted");
  if (permission === "denied") return t("settings.permission.denied");
  if (permission === "unsupported") return t("settings.permission.unsupported");
  return t("settings.permission.default");
}

// src/client.tsx
var TOAST_LIMIT = 3;
var TOAST_TTL_MS = 12e3;
var WELCOME_TTL_MS = 2e4;
var inject = ["slots", "locale", "sessions", "remote", "uiSession", "uiSession.sessionStatus"];
function permissionBadge() {
  const state = currentPermission();
  return state === "granted" ? {} : { permission: state };
}
function safeStorage() {
  try {
    return typeof window === "undefined" ? void 0 : window.localStorage;
  } catch {
    return void 0;
  }
}
function apply(ctx) {
  const storage = safeStorage();
  const settings = createSettingsStore(storage);
  const notices = createNoticeStore(TOAST_LIMIT);
  const chime = createChime();
  const bind = () => ctx.locale.bind(NS);
  const firstRun = (() => {
    if (storage === void 0) return false;
    try {
      return storage.getItem(STORAGE_KEY) === null;
    } catch {
      return false;
    }
  })();
  ctx.effect(() => () => {
    chime.dispose();
  }, "finish-notice: chime");
  const titleOf = (sessionId) => {
    try {
      const row = ctx.sessions.list.getSnapshot().byId[sessionId];
      if (row !== void 0) {
        if (row.displayTitle.trim() !== "") return row.displayTitle;
        if (row.title !== void 0 && row.title.trim() !== "") return row.title;
        if (row.cwd !== void 0 && row.cwd.trim() !== "") {
          const parts = row.cwd.split(/[\\/]/u).filter((part) => part !== "");
          const last = parts[parts.length - 1];
          if (last !== void 0) return last;
          return row.cwd;
        }
      }
    } catch (error) {
      console.warn("[dsh-finish-notice] cannot read the session title:", error);
    }
    const raw = String(sessionId);
    return raw.length > 18 ? `${raw.slice(0, 18)}\u2026` : raw;
  };
  const isSubagent = (sessionId) => {
    try {
      const row = ctx.sessions.list.getSnapshot().byId[sessionId];
      return row !== void 0 && (row.parentId !== void 0 || row.origin === "subagent");
    } catch {
      return false;
    }
  };
  const openSession = (sessionId) => {
    try {
      window.focus();
    } catch {
    }
    if (sessionId === void 0) return;
    try {
      const workspace = ctx.get("uiWorkspace");
      if (workspace !== void 0 && workspace !== null) workspace.openSession(sessionId);
    } catch (error) {
      console.warn("[dsh-finish-notice] cannot open the session:", error);
    }
  };
  const showSystemNotification = (notice) => {
    if (currentPermission() !== "granted") return false;
    try {
      const notification = new window.Notification(notice.title, {
        body: notice.body,
        tag: notice.sessionId === void 0 ? "dsh-finish-notice" : `dsh-finish-notice:${notice.sessionId}`,
        silent: false,
        requireInteraction: true
      });
      notification.onclick = () => {
        openSession(notice.sessionId);
        try {
          notification.close();
        } catch {
        }
      };
      notification.onerror = () => {
        try {
          notification.close();
        } catch {
        }
      };
      return true;
    } catch (error) {
      console.warn("[dsh-finish-notice] cannot show the system notification:", error);
      return false;
    }
  };
  const remind = (kind, sessionId, detail = {}) => {
    const current = settings.getSnapshot();
    if (!current.enabled) return false;
    if (kind === "turn-end" && !current.onTurnEnd) return false;
    if (kind === "interaction" && !current.onInteraction) return false;
    if (kind === "error" && !current.onError) return false;
    if (current.onlyWhenBackground && pageIsActive()) return false;
    const t = bind();
    const title = titleOf(sessionId);
    const time = (/* @__PURE__ */ new Date()).toLocaleTimeString();
    let notice;
    if (kind === "turn-end") {
      notice = {
        id: `turn-end:${sessionId}`,
        kind,
        sessionId,
        title: t("notice.turnEnd.title"),
        body: t("notice.turnEnd.body", { title, time })
      };
    } else if (kind === "interaction") {
      notice = noticeForWaiting(sessionId, detail.waiting ?? "question", title, detail, t, time);
    } else {
      notice = {
        id: `error:${sessionId}`,
        kind,
        sessionId,
        title: t("notice.error.title"),
        body: t("notice.error.body", { title, message: detail.message ?? "" })
      };
    }
    const shown = showSystemNotification(notice);
    if (!shown) {
      notices.push({ ...notice, ttlMs: TOAST_TTL_MS, ...permissionBadge() });
      if (current.sound) chime.play();
    }
    return shown;
  };
  const sendTest = () => {
    const t = bind();
    const notice = {
      id: "test",
      kind: "test",
      title: t("notice.test.title"),
      body: t("notice.test.body"),
      ttlMs: TOAST_TTL_MS
    };
    const shown = showSystemNotification(notice);
    if (!shown && settings.getSnapshot().sound) chime.play();
    return { ...notice, ...shown ? {} : permissionBadge() };
  };
  const enableSystemNotifications = (notice) => {
    void requestPermission().then((state) => {
      if (state === "granted") {
        showSystemNotification(notice);
        notices.dismiss(notice.id);
        return;
      }
      notices.push({ ...notice, permission: state === "unsupported" ? "unsupported" : "denied" });
    });
  };
  ctx.effect(() => ctx.locale.register(NS, { zh: ZH, en: EN }), "finish-notice: dictionaries");
  if (firstRun) {
    if (currentPermission() !== "granted") {
      const t = bind();
      notices.push({
        id: "welcome",
        kind: "welcome",
        title: t("notice.welcome.title"),
        body: t("notice.welcome.body"),
        ttlMs: WELCOME_TTL_MS,
        ...permissionBadge()
      });
    }
    settings.persist();
  }
  ctx.effect(() => {
    const disposers = [];
    const subscribe = (event, listener) => {
      try {
        disposers.push(ctx.remote.$on(event, listener));
      } catch (error) {
        console.warn(`[dsh-finish-notice] cannot listen to ${event}:`, error);
      }
    };
    subscribe("api-session/status", (sessionId, running) => {
      if (running) return;
      try {
        if (isSubagent(sessionId)) return;
        remind("turn-end", sessionId);
      } catch (error) {
        console.warn("[dsh-finish-notice] turn-end reminder failed:", error);
      }
    });
    subscribe("api-session/error", (sessionId, message) => {
      try {
        if (isSubagent(sessionId)) return;
        remind("error", sessionId, { message });
      } catch (error) {
        console.warn("[dsh-finish-notice] error reminder failed:", error);
      }
    });
    return () => {
      for (const dispose of disposers) {
        try {
          dispose();
        } catch (error) {
          console.warn("[dsh-finish-notice] cannot remove a listener:", error);
        }
      }
    };
  }, "finish-notice: remote events");
  ctx.effect(() => {
    const source = ctx.uiSession.sessionStatus;
    const waiting = /* @__PURE__ */ new Map();
    const sync = () => {
      try {
        const snapshot = source.getSnapshot();
        for (const [sessionId, status] of snapshot) {
          const interaction = status.pendingInteraction;
          if (interaction === void 0) {
            waiting.delete(sessionId);
            continue;
          }
          if (waiting.get(sessionId) === interaction.key) continue;
          waiting.set(sessionId, interaction.key);
          if (isSubagent(sessionId)) continue;
          remind("interaction", sessionId, detailFor(interaction));
        }
      } catch (error) {
        console.warn("[dsh-finish-notice] interaction reminder failed:", error);
      }
    };
    const unsubscribe = source.subscribe(sync);
    sync();
    return () => {
      unsubscribe();
      waiting.clear();
    };
  }, "finish-notice: pending interactions");
  ctx.slots.inject("shell.overlay", () => ctx.slots.register({
    name: "shell.overlay",
    id: "finish-notice.toasts",
    order: 90,
    locale: NS,
    inject: () => ({
      notices,
      onOpen: (notice) => {
        openSession(notice.sessionId);
      },
      onEnable: (notice) => {
        enableSystemNotifications(notice);
      }
    })
  }, NoticeStack));
  ctx.slots.inject("settings.section", () => ctx.slots.register({
    name: "settings.section",
    id: "finish-notice",
    order: 25,
    label: () => bind()("settings.nav"),
    locale: NS,
    inject: () => ({ settings, sendTest })
  }, SettingsSection));
}
function noticeForWaiting(sessionId, waiting, sessionTitle, detail, t, time) {
  if (waiting === "approval") {
    return {
      id: `interaction:${sessionId}`,
      kind: "interaction",
      sessionId,
      title: t("notice.approval.title"),
      body: t("notice.approval.body", { title: sessionTitle, time, tool: detail.tool ?? "?" })
    };
  }
  if (waiting === "plan-review") {
    return {
      id: `interaction:${sessionId}`,
      kind: "interaction",
      sessionId,
      title: t("notice.planReview.title"),
      body: t("notice.planReview.body", { title: sessionTitle, time })
    };
  }
  return {
    id: `interaction:${sessionId}`,
    kind: "interaction",
    sessionId,
    title: t("notice.question.title"),
    body: t("notice.question.body", { title: sessionTitle, time })
  };
}
function detailFor(interaction) {
  if (interaction.kind === "approval") {
    return { waiting: "approval", tool: typeof interaction.toolName === "string" ? interaction.toolName : void 0 };
  }
  if (interaction.kind === "plan-review") return { waiting: "plan-review" };
  return { waiting: "question" };
}
    return module.exports;
  },
});

