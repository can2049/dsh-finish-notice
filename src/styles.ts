/**
 * Styles for the fallback reminder stack and the settings page.
 *
 * Rendered as a `<style>` element by the owning component, so unmounting the
 * slot entry removes them. Every color resolves through a host theme token;
 * geometry copies the host's settings pages and toasts.
 */
export const CSS = `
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
`
