(function () {
  "use strict";

  const SVG_SPRITE = `
    <svg style="display:none" aria-hidden="true">
      <symbol id="ic-gamepad" viewBox="0 0 24 24"><path fill="currentColor" d="M17.5 7H6.5C3.9 7 2 9.1 2 11.7c0 2.5 1.9 4.6 4.4 4.6h1.7l1.4-1.6h5l1.4 1.6h1.7c2.5 0 4.4-2.1 4.4-4.6C22 9.1 20.1 7 17.5 7zM8.5 12.5H7v1.5H5.5v-1.5H4V11h1.5V9.5H7V11h1.5v1.5zm6.75.75a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm2.5-2a1 1 0 1 1 0-2 1 1 0 0 1 0 2z"/></symbol>
      <symbol id="ic-bookmark" viewBox="0 0 24 24"><path fill="currentColor" d="M17 3H7c-1.1 0-2 .9-2 2v16l7-3 7 3V5c0-1.1-.9-2-2-2z"/></symbol>
      <symbol id="ic-wallpaper" viewBox="0 0 24 24"><path fill="currentColor" d="M4 4h7V2H4c-1.1 0-2 .9-2 2v7h2V4zm6 9l-4 5h12l-3-4-2.03 2.71L10 13zm7-4.5c0-.83-.67-1.5-1.5-1.5S14 7.67 14 8.5s.67 1.5 1.5 1.5S17 9.33 17 8.5zM20 2h-7v2h7v7h2V4c0-1.1-.9-2-2-2zm0 18h-7v2h7c1.1 0 2-.9 2-2v-7h-2v7zM4 13H2v7c0 1.1.9 2 2 2h7v-2H4v-7z"/></symbol>
      <symbol id="ic-settings" viewBox="0 0 24 24"><path fill="currentColor" d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58a.49.49 0 0 0 .12-.61l-1.92-3.32a.49.49 0 0 0-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54a.48.48 0 0 0-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96a.49.49 0 0 0-.59.22L2.74 8.87a.48.48 0 0 0 .12.61l2.03 1.58c-.05.3-.07.62-.07.94s.02.64.07.94l-2.03 1.58a.49.49 0 0 0-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32a.49.49 0 0 0-.12-.61l-2.01-1.58zM12 15.6A3.6 3.6 0 1 1 12 8.4a3.6 3.6 0 0 1 0 7.2z"/></symbol>
      <symbol id="ic-wifi-find" viewBox="0 0 24 24"><path fill="currentColor" d="M12 4C7.31 4 3.07 5.9 0 8.98L12 21l3.35-3.36A5.48 5.48 0 0 1 13 13c0-3.04 2.46-5.5 5.5-5.5.96 0 1.86.25 2.65.68L24 5.33A16.93 16.93 0 0 0 12 4zm6.5 5a4 4 0 1 0 2.52 7.11l1.89 1.89 1.09-1.09-1.89-1.89A4 4 0 0 0 18.5 9zm0 6a2 2 0 1 1 0-4 2 2 0 0 1 0 4z"/></symbol>
      <symbol id="ic-remote" viewBox="0 0 24 24"><path fill="currentColor" d="M9 9h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2zm3 3a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM7.05 6.05l1.41 1.41a5 5 0 0 1 7.08 0l1.41-1.41a7 7 0 0 0-9.9 0zM4.93 3.93l1.41 1.41a8 8 0 0 1 11.32 0l1.41-1.41a10 10 0 0 0-14.14 0z"/></symbol>
      <symbol id="ic-more" viewBox="0 0 24 24"><path fill="currentColor" d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></symbol>
      <symbol id="ic-send" viewBox="0 0 24 24"><path fill="currentColor" d="M3.4 20.4l17.45-7.48a1 1 0 0 0 0-1.84L3.4 3.6a.993.993 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91z"/></symbol>
      <symbol id="ic-play" viewBox="0 0 24 24"><path fill="currentColor" d="M8 6.82v10.36c0 .79.87 1.27 1.54.84l8.14-5.18a1 1 0 0 0 0-1.69L9.54 5.98A.998.998 0 0 0 8 6.82z"/></symbol>
      <symbol id="ic-pause" viewBox="0 0 24 24"><path fill="currentColor" d="M8 19c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2s-2 .9-2 2v10c0 1.1.9 2 2 2zm6-12v10c0 1.1.9 2 2 2s2-.9 2-2V7c0-1.1-.9-2-2-2s-2 .9-2 2z"/></symbol>
      <symbol id="ic-power" viewBox="0 0 24 24"><path fill="currentColor" d="M12 3a1.1 1.1 0 0 0-1.1 1.1v7.2a1.1 1.1 0 0 0 2.2 0V4.1A1.1 1.1 0 0 0 12 3zm5.5 2.7a1.05 1.05 0 0 0-1.48 1.48A6.5 6.5 0 1 1 7.98 7.18 1.05 1.05 0 0 0 6.5 5.7a8.6 8.6 0 1 0 11 0z"/></symbol>
      <symbol id="ic-input" viewBox="0 0 24 24"><path fill="currentColor" d="M20 4H4c-1.1 0-2 .9-2 2v3h2V6h16v12H4v-3H2v3c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm-8.3 11.3l3.6-3.3-3.6-3.3a.95.95 0 0 0-1.6.7V11H2v2h8.1v1.6c0 .85 1 .99 1.6.7z"/></symbol>
      <symbol id="ic-mute" viewBox="0 0 24 24"><path fill="currentColor" d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.8 8.8 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z"/></symbol>
      <symbol id="ic-vol-down" viewBox="0 0 24 24"><path fill="currentColor" d="M18.5 12A4.5 4.5 0 0 0 16 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z"/></symbol>
      <symbol id="ic-vol-up" viewBox="0 0 24 24"><path fill="currentColor" d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z"/></symbol>
      <symbol id="ic-back" viewBox="0 0 24 24"><path fill="currentColor" d="M19 11H7.83l4.88-4.88c.39-.39.39-1.03 0-1.42a.996.996 0 0 0-1.41 0l-6.59 6.59a.996.996 0 0 0 0 1.41l6.59 6.59a.996.996 0 1 0 1.41-1.41L7.83 13H19c.55 0 1-.45 1-1s-.45-1-1-1z"/></symbol>
      <symbol id="ic-home" viewBox="0 0 24 24"><path fill="currentColor" d="M10 19v-5h4v5c0 .55.45 1 1 1h3c.55 0 1-.45 1-1v-7h1.7c.46 0 .68-.57.33-.87L12.67 3.6c-.38-.34-.96-.34-1.34 0l-8.36 7.53c-.34.3-.13.87.33.87H5v7c0 .55.45 1 1 1h3c.55 0 1-.45 1-1z"/></symbol>
      <symbol id="ic-image" viewBox="0 0 24 24"><path fill="currentColor" d="M21 19V5c0-1.1-.9-2-2-2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2zM8.5 13.5l2.5 3.01L14.5 12l4.5 6H5l3.5-4.5z"/></symbol>
      <symbol id="ic-restore" viewBox="0 0 24 24"><path fill="currentColor" d="M13 3a9 9 0 0 0-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42A8.954 8.954 0 0 0 13 21a9 9 0 0 0 0-18zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/></symbol>
      <symbol id="ic-preview" viewBox="0 0 24 24"><path fill="currentColor" d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14c1.1 0 2-.9 2-2V5a2 2 0 0 0-2-2zm0 16H5V7h14v12zm-7-8.5c1.84 0 3.48.96 4.34 2.5-.86 1.54-2.5 2.5-4.34 2.5s-3.48-.96-4.34-2.5c.86-1.54 2.5-2.5 4.34-2.5M12 9c-2.73 0-5.06 1.66-6 4 .94 2.34 3.27 4 6 4s5.06-1.66 6-4c-.94-2.34-3.27-4-6-4zm0 5.5a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/></symbol>
      <symbol id="ic-search" viewBox="0 0 24 24"><path fill="currentColor" d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></symbol>
      <symbol id="ic-upload" viewBox="0 0 24 24"><path fill="currentColor" d="M9 16h6v-6h4l-7-7-7 7h4v6zm-4 2h14v2H5v-2z"/></symbol>
      <symbol id="ic-download" viewBox="0 0 24 24"><path fill="currentColor" d="M19 9h-4V3H9v6H5l7 7 7-7zM5 18v2h14v-2H5z"/></symbol>
      <symbol id="ic-edit" viewBox="0 0 24 24"><path fill="currentColor" d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25zM20.71 7.04a.996.996 0 0 0 0-1.41l-2.34-2.34a.996.996 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83z"/></symbol>
      <symbol id="ic-trash" viewBox="0 0 24 24"><path fill="currentColor" d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/></symbol>
    </svg>
  `;

  function ic(name, size, style) {
    const s = size || 16;
    const st = style ? ` style="${style}"` : "";
    return `<svg class="ic" width="${s}" height="${s}"${st}><use href="#ic-${name}"/></svg>`;
  }

  function renderBottomNav(activeTab, dimmed) {
    const tabs = [
      { id: "unit", label: "Unit", icon: "gamepad" },
      { id: "simpanan", label: "Simpanan", icon: "bookmark", badge: "8" },
      { id: "layar", label: "Layar TV", icon: "wallpaper" },
      { id: "setelan", label: "Setelan", icon: "settings" },
    ];
    const items = tabs
      .map(
        (t) => `
      <div class="m-bnav-item${t.id === activeTab ? " active" : ""}">
        <div class="m-bnav-icon">
          ${ic(t.icon, 16)}
          ${t.badge ? `<span class="m-badge-8">${t.badge}</span>` : ""}
        </div>
        <span>${t.label}</span>
      </div>`
      )
      .join("");
    return `<div class="m-bnav"${dimmed ? ' style="opacity:0.45;"' : ""}>${items}</div>`;
  }

  function renderSysNav(pushBottom) {
    return `
      <div class="m-sysnav"${pushBottom ? ' style="margin-top:auto;"' : ""}>
        <span style="width:10px;height:10px;border-radius:2px;background:rgba(148,163,184,0.75);"></span>
        <span style="width:14px;height:14px;border-radius:50%;border:2px solid rgba(148,163,184,0.75);"></span>
        <span style="width:0;height:0;border-top:5px solid transparent;border-bottom:5px solid transparent;border-right:8px solid rgba(148,163,184,0.75);"></span>
      </div>`;
  }

  function phoneFrame(opts) {
    const navHtml = opts.hideBottomNav
      ? renderSysNav(true)
      : renderBottomNav(opts.activeTab, opts.dimNav) + renderSysNav(false);

    return `
      <div class="phone-item">
        <div class="phone-shell">
          <div class="phone-viewport">
            <div class="phone-status">
              <span style="font-weight:500;">${opts.time}</span>
              <div style="display:flex;align-items:center;gap:6px;font-size:10px;color:#94A3B8;">
                <span>Wi-Fi</span><span class="phone-batt">${opts.batt}</span>
              </div>
            </div>
            <div class="phone-body ${opts.bodyClass || ""}"${opts.bodyStyle ? ` style="${opts.bodyStyle}"` : ""}>
              ${opts.body}
            </div>
            ${navHtml}
          </div>
        </div>
      </div>`;
  }

  function remoteKeyBox(iconName, labelHtml, color) {
    const col = color || "#F8FAFC";
    return `
      <div style="display:flex;flex-direction:column;align-items:center;gap:4px;">
        <div class="m-elevated" style="width:46px;height:46px;border-radius:13px;display:flex;align-items:center;justify-content:center;color:${col};">
          ${ic(iconName, 20)}
        </div>
        <div style="font-size:8.5px;color:#94A3B8;line-height:11px;white-space:nowrap;">${labelHtml}</div>
      </div>`;
  }

  function dpadRoundKey(pathD) {
    return `
      <div class="m-elevated" style="width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;">
        <svg width="20" height="20" viewBox="0 0 24 24"><path fill="currentColor" d="${pathD}"/></svg>
      </div>`;
  }

  function savedItemCard(name, duration, meta) {
    return `
      <div class="m-surface m-stack-sm" style="padding:12px;">
        <div style="display:flex;align-items:flex-start;justify-content:space-between;">
          <div>
            <div style="font-size:13px;font-weight:700;">${name}</div>
            <div style="font-size:10px;color:#94A3B8;">Tanpa kontak</div>
          </div>
          <div style="font-size:17px;font-weight:800;color:#00E5A0;font-variant-numeric:tabular-nums;">${duration}</div>
        </div>
        <div style="font-size:10px;color:#94A3B8;">${meta}</div>
        <div style="display:flex;align-items:center;gap:8px;">
          <div class="m-btn-mint" style="flex:1;">${ic("play", 14)}<span>Gunakan</span></div>
          ${ic("edit", 16, "color:#94A3B8;margin:0 4px;")}
          ${ic("trash", 16, "color:#FB7185;margin:0 4px;")}
        </div>
      </div>`;
  }

  function tvHdmiOverlayFrame(opts) {
    return `
      <div class="tv-item">
        <div class="tv-shell">
          <div class="tv-scaler">
            <div class="tv-viewport" style="display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:20px;background:linear-gradient(145deg,#10429C 0%,#1554C2 50%,#0D357E 100%);">
              <svg width="54" height="54" viewBox="0 0 64 64" fill="none" stroke="rgba(125,211,252,0.65)" stroke-width="3.6" stroke-linejoin="round" style="margin-bottom:10px;">
                <rect x="18" y="8" width="28" height="13" rx="1.5" />
                <line x1="26" y1="13" x2="26" y2="17" /><line x1="32" y1="13" x2="32" y2="17" /><line x1="38" y1="13" x2="38" y2="17" />
                <path d="M13 21h38l-6 21v12H19V42l-6-21z" />
              </svg>
              <div style="font-size:15px;font-weight:500;color:#FFFFFF;">HDMI 1 - No signal</div>
              <div style="font-size:10.5px;color:rgba(224,242,254,0.75);margin-top:2px;">Check the connection or select a different input source</div>

              <div style="position:absolute;top:14px;right:14px;width:38%;max-width:205px;border-radius:11px;padding:8px 11px;text-align:left;background:rgba(12,18,32,0.92);border:1.5px solid ${opts.accent};box-shadow:0 12px 26px rgba(0,0,0,0.45);">
                <div style="display:flex;align-items:center;gap:6px;">
                  <span style="width:6px;height:6px;border-radius:50%;background:${opts.accent};flex-shrink:0;"></span>
                  <span style="font-size:8px;font-weight:700;letter-spacing:0.08em;color:${opts.accent};">RENTALKU • PS4 1</span>
                </div>
                <div style="font-size:11.5px;font-weight:700;color:#FFFFFF;margin-top:4px;line-height:1.2;">${opts.title}</div>
                <div style="font-size:9.5px;color:#CBD5E1;margin-top:2px;line-height:1.25;">${opts.subtitle}</div>
              </div>
            </div>
          </div>
        </div>
      </div>`;
  }

  function createScreens() {
    const bars = [
      { d: "02/12", h: 38 },
      { d: "03/12", h: 44 },
      { d: "04/12", h: 54 },
      { d: "05/12", h: 88 },
      { d: "06/12", h: 82 },
      { d: "07/12", h: 48 },
      { d: "08/12", h: 68, active: true },
    ]
      .map(
        (b) => `
      <div style="display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:100%;gap:4px;">
        <div style="width:100%;height:${b.h}%;border-radius:6px;background:${b.active ? "#00E5A0" : "#0E6F55"};"></div>
        <span style="font-size:8.5px;color:${b.active ? "#94A3B8" : "#64748B"};">${b.d}</span>
      </div>`
      )
      .join("");

    return {
      kasir: [
        {
          tab: "Kontrol Unit",
          title: "Kontrol semua unit dalam satu layar",
          desc: "Pantau hitung mundur real-time, estimasi jam selesai, serta status TV dalam satu pandangan. Dilengkapi alarm waktu habis kontinu dan kunci keamanan kasir.",
          points: [
            "Tambah waktu, jeda sesi, atau kirim sisa waktu ke layar TV dengan satu ketukan",
            "Alarm kontinu lewat jalur Alarm HP (Bunyi + Getar, nada kustom MP3, tetap keras meski mode senyap)",
            "Opsional kunci kontrol kasir memakai Sidik Jari / Kunci Layar HP atau PIN 6 angka",
          ],
          html: phoneFrame({
            time: "8:04",
            batt: "40",
            activeTab: "unit",
            bodyClass: "m-stack",
            body: `
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                <div><div class="m-kicker">RENTALKU / KASIR</div><div class="m-h1">Kontrol Unit TV</div></div>
                <div class="m-btn-outline" style="padding:6px 11px;">${ic("wifi-find", 14)}<span>Pindai TV</span></div>
              </div>
              <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
                <div class="m-surface" style="padding:9px 11px;border-radius:14px;"><div style="font-size:18px;font-weight:800;color:#00E5A0;line-height:1;">1</div><div style="font-size:11px;color:#94A3B8;margin-top:4px;">Bermain</div></div>
                <div class="m-surface" style="padding:9px 11px;border-radius:14px;"><div style="font-size:18px;font-weight:800;color:#FBBF24;line-height:1;">0</div><div style="font-size:11px;color:#94A3B8;margin-top:4px;">Dijeda</div></div>
                <div class="m-surface" style="padding:9px 11px;border-radius:14px;"><div style="font-size:18px;font-weight:800;color:#38BDF8;line-height:1;">1</div><div style="font-size:11px;color:#94A3B8;margin-top:4px;">Tersedia</div></div>
              </div>
              <div class="m-surface-active m-stack" style="padding:13px;">
                <div style="display:flex;align-items:center;justify-content:space-between;">
                  <div style="display:flex;align-items:center;gap:8px;"><span style="font-size:15px;font-weight:700;">PS4 1</span><span class="m-pill-mint"><span style="width:6px;height:6px;border-radius:50%;background:#00E5A0;"></span>AKTIF</span></div>
                  <div style="display:flex;align-items:center;gap:10px;">${ic("remote", 16, "color:#00E5A0;")}${ic("more", 16, "color:#94A3B8;")}</div>
                </div>
                <div style="font-size:11px;color:#94A3B8;margin-top:3px;">TV Online • Rp12.345/jam • candra</div>
                <div style="display:flex;align-items:center;gap:13px;padding:2px 0;">
                  <div style="position:relative;width:56px;height:56px;flex-shrink:0;display:flex;align-items:center;justify-content:center;">
                    <svg width="56" height="56" viewBox="0 0 56 56" style="transform:rotate(-90deg);">
                      <circle cx="28" cy="28" r="23" fill="none" stroke="#1E293B" stroke-width="4.5" />
                      <circle cx="28" cy="28" r="23" fill="none" stroke="#00E5A0" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="144.5" stroke-dashoffset="7.2" />
                    </svg>
                    <span style="position:absolute;font-size:10px;font-weight:700;color:#00E5A0;">95%</span>
                  </div>
                  <div>
                    <div style="font-size:26px;font-weight:800;line-height:1;font-variant-numeric:tabular-nums;">00:05:44</div>
                    <div style="font-size:11px;color:#94A3B8;margin-top:4px;">Selesai pukul 08:11</div>
                  </div>
                </div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:7px;">
                  <div class="m-btn-mint"><span>+</span><span>Waktu</span></div>
                  <div class="m-btn-outline">${ic("pause", 13)}<span>Pause</span></div>
                  <div class="m-btn-outline">${ic("send", 12)}<span>Sisa</span></div>
                </div>
              </div>
              <div class="m-surface m-stack" style="padding:13px;border-radius:18px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">
                  <div style="display:flex;align-items:center;gap:7px;min-width:0;"><span style="font-size:15px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">PS4 2 Hisense</span><span class="m-pill-cyan"><span style="width:6px;height:6px;border-radius:50%;background:#38BDF8;"></span>TERSEDIA</span></div>
                  <div style="display:flex;align-items:center;gap:10px;flex-shrink:0;">${ic("remote", 16, "color:#00E5A0;")}${ic("more", 16, "color:#94A3B8;")}</div>
                </div>
                <div style="font-size:11px;color:#94A3B8;margin-top:3px;">Hisense VIDAA • Rp12.345/jam</div>
                <div style="display:flex;align-items:center;gap:13px;padding:2px 0;">
                  <div style="position:relative;width:56px;height:56px;flex-shrink:0;display:flex;align-items:center;justify-content:center;">
                    <svg width="56" height="56" viewBox="0 0 56 56"><circle cx="28" cy="28" r="23" fill="none" stroke="#1E293B" stroke-width="4.5" /></svg>
                    <span style="position:absolute;font-size:9px;font-weight:800;color:#38BDF8;">READY</span>
                  </div>
                  <div>
                    <div style="font-size:26px;font-weight:800;line-height:1;color:#64748B;font-variant-numeric:tabular-nums;">00:00:00</div>
                    <div style="font-size:11px;color:#94A3B8;margin-top:4px;">Sisa waktu disimpan • unit tersedia</div>
                  </div>
                </div>
                <div class="m-btn-mint" style="padding:9px;font-size:12px;">${ic("play", 14)}<span>Mulai Sesi</span></div>
              </div>
              <div style="font-size:10px;color:#64748B;padding-right:48px;line-height:1.35;">Tarik ke bawah untuk memperbarui status Online/Offline semua TV</div>
              <div style="position:absolute;right:13px;bottom:10px;width:42px;height:42px;border-radius:14px;background:#00E5A0;color:#041410;display:flex;align-items:center;justify-content:center;font-size:22px;box-shadow:0 8px 18px rgba(0,0,0,0.4);">+</div>
            `,
          }),
        },
        {
          tab: "Remote TV 4×4",
          title: "Remote Android TV responsif tanpa ADB",
          desc: "Tak perlu lagi mencari remote fisik yang terselip di sofa. Buka panel Remote TV langsung dari kartu unit dengan latensi instan lewat protokol resmi Android TV.",
          points: [
            "Ketuk Power untuk Sleep TV, atau tahan Power untuk memunculkan menu Power Off",
            "Pindah Source Input HDMI dan buka Setelan TV langsung dari meja kasir",
            "Navigasi D-Pad lengkap beserta tombol Back, Home, Mute, dan pengatur Volume",
          ],
          html: phoneFrame({
            time: "8:03",
            batt: "40",
            activeTab: "unit",
            dimNav: true,
            bodyStyle: "overflow:hidden;padding:0;",
            body: `
              <div class="m-stack" style="padding:4px 12px 10px;opacity:0.34;pointer-events:none;">
                <div style="display:flex;align-items:center;justify-content:space-between;">
                  <div><div class="m-kicker">RENTALKU / KASIR</div><div class="m-h1">Kontrol Unit TV</div></div>
                  <div class="m-btn-outline" style="padding:6px 11px;"><span>Pindai TV</span></div>
                </div>
                <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
                  <div class="m-surface" style="padding:8px 11px;border-radius:14px;"><div style="font-size:17px;font-weight:800;color:#00E5A0;">0</div><div style="font-size:10px;color:#94A3B8;">Bermain</div></div>
                  <div class="m-surface" style="padding:8px 11px;border-radius:14px;"><div style="font-size:17px;font-weight:800;color:#FBBF24;">0</div><div style="font-size:10px;color:#94A3B8;">Dijeda</div></div>
                  <div class="m-surface" style="padding:8px 11px;border-radius:14px;"><div style="font-size:17px;font-weight:800;color:#38BDF8;">2</div><div style="font-size:10px;color:#94A3B8;">Tersedia</div></div>
                </div>
                <div class="m-surface" style="height:136px;padding:12px;border-radius:18px;font-weight:700;font-size:14px;">PS4 1</div>
                <div class="m-surface" style="height:136px;padding:12px;border-radius:18px;font-weight:700;font-size:14px;">PS4 2 Hisense</div>
                <div style="font-size:10px;color:#64748B;padding-right:48px;">Tarik ke bawah untuk memperbarui status Online/Offline semua TV</div>
              </div>
              <div style="position:absolute;right:13px;bottom:12px;width:42px;height:42px;border-radius:14px;background:rgba(0,229,160,0.38);"></div>
              <div style="position:absolute;inset:0;background:rgba(5,8,16,0.56);display:flex;align-items:center;justify-content:center;padding:34px 15px 12px;">
                <div style="width:100%;border-radius:22px;padding:14px 15px;background:#131B2C;border:1px solid #24324A;box-shadow:0 20px 40px rgba(0,0,0,0.65);">
                  <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;">
                    <div>
                      <div style="font-size:9.5px;font-weight:700;letter-spacing:0.08em;color:#00E5A0;">REMOTE TV</div>
                      <div style="font-size:17px;font-weight:800;line-height:1.2;">PS4 1</div>
                    </div>
                    <div style="display:flex;align-items:center;gap:11px;">
                      <span class="m-pill-mint"><span style="width:6px;height:6px;border-radius:50%;background:#00E5A0;"></span>MENYALA</span>
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#94A3B8" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>
                    </div>
                  </div>
                  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center;margin-bottom:14px;">
                    ${remoteKeyBox("power", "Power<br/>Tahan: Off", "#FB7185")}
                    ${remoteKeyBox("input", "Source Input")}
                    ${remoteKeyBox("settings", "Setelan<br/>Tahan: Penuh")}
                    ${remoteKeyBox("mute", "Mute")}
                  </div>
                  <div style="display:flex;flex-direction:column;align-items:center;gap:6px;margin-bottom:15px;">
                    ${dpadRoundKey("M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z")}
                    <div style="display:flex;align-items:center;justify-content:center;gap:10px;">
                      ${dpadRoundKey("M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6z")}
                      <div style="width:56px;height:56px;border-radius:50%;background:#00E5A0;color:#041410;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:900;">OK</div>
                      ${dpadRoundKey("M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6z")}
                    </div>
                    ${dpadRoundKey("M7.41 8.59L12 13.17l4.59-4.58L18 10l-6 6-6-6z")}
                  </div>
                  <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;text-align:center;">
                    ${remoteKeyBox("back", "Back")}
                    ${remoteKeyBox("home", "Home")}
                    ${remoteKeyBox("vol-down", "Vol –", "#00E5A0")}
                    ${remoteKeyBox("vol-up", "Vol +", "#00E5A0")}
                  </div>
                </div>
              </div>
            `,
          }),
        },
        {
          tab: "Tema Kunci 16:9",
          title: "Kustomisasi wallpaper & poster rental 16:9",
          desc: "Tampilkan identitas brand rentalmu di setiap layar TV saat sesi selesai. Pilih gambar dari galeri HP, potong presisi 16:9, lalu kirim ke seluruh TV via Wi-Fi.",
          points: [
            "Editor geser & zoom 16:9 WYSIWYG menghasilkan kualitas Full HD tajam di layar TV",
            "Bebas atur judul, pesan subjudul, transparansi lapisan gelap (scrim), badge unit, dan jam",
            "Tombol Pratinjau 6 detik untuk mengecek hasil langsung di layar TV kapan saja",
          ],
          html: phoneFrame({
            time: "5:03",
            batt: "76",
            activeTab: "layar",
            bodyClass: "m-stack",
            body: `
              <div>
                <div class="m-kicker">CUSTOM LAYAR KUNCI</div>
                <div class="m-h1">Tema Layar TV</div>
                <div class="m-sub" style="margin-top:2px;">Pilih gambar wallpaper atau poster desain rental dari galeri HP, atur crop 16:9, lalu kirim ke semua Android TV via Wi-Fi.</div>
              </div>
              <div style="aspect-ratio:16/9;width:100%;border-radius:16px;border:1.5px solid rgba(0,229,160,0.55);position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:12px;background:linear-gradient(135deg,#0B1324 0%,#1A1038 52%,#0A2530 100%);">
                <div style="position:absolute;inset:0;background:rgba(6,10,20,0.58);"></div>
                <span style="position:relative;padding:2px 10px;border-radius:999px;font-size:9px;font-weight:700;color:#00E5A0;border:1px solid #00E5A0;background:rgba(12,24,38,0.72);">UNIT 01</span>
                <div style="position:relative;font-size:17px;font-weight:900;color:#FFFFFF;margin-top:6px;">WAKTU HABIS</div>
                <div style="position:relative;font-size:9.5px;color:#E2E8F0;margin-top:2px;line-height:1.35;">Terima kasih sudah bermain di RentalKu.<br/>Silakan hubungi kasir untuk tambah waktu.</div>
                <div style="position:absolute;bottom:7px;right:10px;font-size:9px;color:#94A3B8;">19:45</div>
              </div>
              <div style="display:flex;gap:8px;">
                <div class="m-btn-mint" style="flex:1;">${ic("image", 15)}<span>Pilih Gambar</span></div>
                <div class="m-btn-outline" style="padding:8px 14px;">${ic("restore", 15)}<span>Default</span></div>
              </div>
              <div class="m-surface m-stack" style="padding:12px;">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">
                  <div>
                    <div style="font-size:11.5px;font-weight:600;">Tampilkan Teks di Atas Gambar</div>
                    <div style="font-size:9.5px;color:#94A3B8;line-height:1.25;margin-top:2px;">Matikan jika poster buatanmu sudah memuat tulisan "WAKTU HABIS"</div>
                  </div>
                  <div class="m-switch-on"><div class="m-switch-thumb"></div></div>
                </div>
                <div style="position:relative;border:1px solid #24324A;border-radius:10px;padding:8px 10px;">
                  <span style="position:absolute;top:-7px;left:8px;background:#111827;padding:0 4px;font-size:9px;color:#94A3B8;">Judul Layar Kunci</span>
                  <div style="font-size:11px;">WAKTU HABIS</div>
                </div>
                <div style="position:relative;border:1px solid #24324A;border-radius:10px;padding:8px 10px;">
                  <span style="position:absolute;top:-7px;left:8px;background:#111827;padding:0 4px;font-size:9px;color:#94A3B8;">Keterangan / Pesan</span>
                  <div style="font-size:10.5px;line-height:1.35;">Terima kasih sudah bermain di RentalKu.<br/>Silakan hubungi kasir untuk tambah waktu.</div>
                </div>
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:10.5px;margin-bottom:6px;">
                    <span>Kegelapan Lapisan (Scrim)</span><span style="font-weight:700;color:#00E5A0;">58%</span>
                  </div>
                  <div style="position:relative;height:14px;display:flex;align-items:center;">
                    <div style="width:100%;height:4px;border-radius:999px;background:#24324A;overflow:hidden;"><div style="width:66%;height:100%;background:#00E5A0;"></div></div>
                    <div style="position:absolute;left:63%;width:13px;height:13px;border-radius:50%;background:#00E5A0;"></div>
                  </div>
                </div>
                <div style="display:flex;align-items:center;justify-content:space-between;font-size:11px;"><span>Tampilkan Badge Nama Unit</span><div class="m-switch-on"><div class="m-switch-thumb"></div></div></div>
                <div style="display:flex;align-items:center;justify-content:space-between;font-size:11px;"><span>Tampilkan Jam di Sudut TV</span><div class="m-switch-on"><div class="m-switch-thumb"></div></div></div>
              </div>
              <div class="m-surface m-stack-sm" style="padding:12px;">
                <div style="font-size:10px;font-weight:700;color:#00E5A0;">Target TV (1 terhubung)</div>
                <div style="display:flex;gap:6px;"><span class="m-chip-on">Semua TV</span><span class="m-chip-off">Pilih Unit Tertentu</span></div>
                <div class="m-btn-mint">${ic("send", 14)}<span>Terapkan ke TV Sekarang</span></div>
                <div class="m-btn-outline">${ic("preview", 14)}<span>Pratinjau di Layar TV (6 detik)</span></div>
              </div>
            `,
          }),
        },
        {
          tab: "Simpanan Waktu",
          title: "Simpan sisa menit pelanggan dengan rapi",
          desc: "Pelanggan harus pulang mendadak saat waktu masih tersisa? Jeda sesi lalu simpan saldonya — unit langsung kosong kembali untuk pelanggan berikutnya.",
          points: [
            "Gunakan kembali ke unit mana pun secara utuh maupun sebagian menit saja",
            "Otomatis membuka kunci TV dan menampilkan notifikasi lanjut bermain tanpa mencatat pendapatan ganda",
            "Dukung ekspor Backup JSON dan Pulihkan JSON untuk keamanan data jangka panjang",
          ],
          html: phoneFrame({
            time: "8:11",
            batt: "39",
            activeTab: "simpanan",
            bodyClass: "m-stack-sm",
            body: `
              <div>
                <div class="m-kicker">PELANGGAN</div>
                <div class="m-h1">Sisa Waktu Tersimpan</div>
                <div style="font-size:11px;color:#00E5A0;margin-top:2px;">8 simpanan • Total 03:32:42</div>
              </div>
              <div style="padding:9px 11px;border-radius:12px;border:1px solid #24324A;display:flex;align-items:center;gap:8px;font-size:11px;color:#94A3B8;">
                ${ic("search", 15)}<span>Cari nama, kontak, atau unit asal...</span>
              </div>
              <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:8px;">
                <div class="m-btn-outline">${ic("upload", 14)}<span>Backup JSON</span></div>
                <div class="m-btn-outline">${ic("download", 14)}<span>Pulihkan JSON</span></div>
              </div>
              <div style="font-size:10px;color:#94A3B8;line-height:1.35;">Simpan cadangan daftar sisa waktu ke file JSON agar mudah dipulihkan kapan saja.</div>
              ${savedItemCard("arkan", "00:06:00", "Dari PS4 2 Hisense • Disimpan 07 Des 2026, 07:26")}
              ${savedItemCard("surya", "00:35:40", "Dari PS4 1 • Disimpan 05 Des 2026, 16:44")}
            `,
          }),
        },
        {
          tab: "Rekap & Privasi",
          title: "Laporan pendapatan otomatis & sensor privasi",
          desc: "Setiap sesi mulai maupun tambah waktu tercatat otomatis dengan hitungan tarif proporsional (atau Rp0 untuk bonus), lengkap dengan grafik tren 7 hari terakhir.",
          points: [
            "Filter laporan fleksibel per Hari, Bulan, Tahun, atau Total keseluruhan",
            "Nominal disensor secara bawaan (Rp ••••••) — ketuk 2× kartu utama untuk membuka atau menyembunyikan",
            "Otomatis kembali tersensor begitu aplikasi diminimalkan atau layar HP mati",
          ],
          html: phoneFrame({
            time: "8:08",
            batt: "39",
            hideBottomNav: true,
            bodyClass: "m-stack",
            body: `
              <div style="display:flex;align-items:center;justify-content:space-between;">
                <div style="display:flex;align-items:center;gap:11px;">
                  ${ic("back", 20)}
                  <div><div class="m-kicker">PENDAPATAN</div><div class="m-h1" style="font-size:18px;">Rekap Pembayaran</div></div>
                </div>
                ${ic("trash", 20, "color:#FB7185;")}
              </div>
              <div style="display:flex;gap:6px;">
                <span class="m-chip-on">Harian</span><span class="m-chip-off">Bulanan</span><span class="m-chip-off">Tahunan</span><span class="m-chip-off">Total</span>
              </div>
              <div class="m-surface" style="padding:10px 14px;border-radius:14px;display:flex;align-items:center;justify-content:space-between;font-size:12px;font-weight:700;">
                <span style="color:#94A3B8;">‹</span><span>08 Desember 2026</span><span style="color:#94A3B8;">›</span>
              </div>
              <div class="m-surface-active m-stack" style="padding:15px;">
                <div style="font-size:10px;font-weight:700;letter-spacing:0.06em;color:#94A3B8;">PENDAPATAN DITERIMA</div>
                <div style="font-size:26px;font-weight:800;color:#00E5A0;line-height:1;font-variant-numeric:tabular-nums;">Rp123.450</div>
                <div style="font-size:11px;color:#94A3B8;">10 pembayaran • 08 Desember 2026</div>
                <div style="padding-top:4px;">
                  <div style="font-size:10.5px;font-weight:700;color:#CBD5E1;margin-bottom:10px;">Tren 7 Hari Terakhir</div>
                  <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:6px;height:80px;align-items:end;">${bars}</div>
                </div>
              </div>
              <div class="m-surface" style="padding:13px;display:flex;align-items:center;justify-content:space-between;">
                <div><div style="font-size:12px;font-weight:700;">PS4 1 • 1 Jam</div><div style="font-size:10px;color:#94A3B8;">candra • 08:04</div></div>
                <div style="font-size:12px;font-weight:800;color:#00E5A0;font-variant-numeric:tabular-nums;">+Rp12.345</div>
              </div>
            `,
          }),
        },
      ],
      tv: [
        {
          tab: "Setup 1 Izin",
          title: "Pemasangan bersih tanpa ADB & tanpa PC",
          desc: "Aplikasi RentalKu TV berjalan ringan di latar belakang Android TV / Google TV sejak TV dinyalakan, siap menerima perintah lokal dari HP Kasir kapan pun.",
          points: [
            "Hanya butuh 1 izin Overlay standar — tanpa USB Debugging/ADB dan tanpa layanan Aksesibilitas",
            "Pairing aman menggunakan kode 6 digit sekali pakai dengan proteksi anti-brute-force",
            "Auto-discovery otomatis di jaringan Wi-Fi walau alamat IP DHCP router berubah",
          ],
          html: `
            <div class="tv-item">
              <div class="tv-shell">
                <div class="tv-scaler">
                  <div class="tv-viewport" style="padding:16px 18px;display:flex;flex-direction:column;justify-content:space-between;">
                    <div>
                      <div style="font-size:9px;font-weight:700;letter-spacing:0.14em;color:#00E5A0;">RENTALKU TV • v2.4.4</div>
                      <div style="font-size:17px;font-weight:900;line-height:1.2;margin-top:2px;">Android TV Ruang 1</div>
                      <div style="font-size:9.5px;color:#94A3B8;margin-top:2px;">Server LAN Aktif • 192.168.1.105:47890 • ID a7f3c912</div>
                    </div>
                    <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:11px;margin-top:9px;flex:1;">
                      <div class="m-surface" style="border-radius:12px;padding:11px;display:flex;flex-direction:column;justify-content:space-between;">
                        <div>
                          <div style="font-size:8px;font-weight:700;letter-spacing:0.11em;color:#00E5A0;">PAIRING KASIR (OVERLAY &amp; KUNCI)</div>
                          <div style="font-size:8.8px;color:#FBBF24;margin-top:4px;line-height:1.3;">Status: BELUM DIPAIRING — Masukkan kode di bawah ke HP Kasir</div>
                          <div style="margin-top:7px;padding:7px;border-radius:9px;background:#0B1324;border:1px solid #24324A;text-align:center;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:17px;font-weight:700;letter-spacing:0.22em;color:#00E5A0;">482 915</div>
                        </div>
                        <div style="display:grid;gap:5px;margin-top:7px;">
                          <div style="padding:5px;border-radius:8px;background:#00E5A0;color:#041410;text-align:center;font-size:8.8px;font-weight:700;">Buat Kode Pairing 6 Digit</div>
                          <div style="padding:4px;border-radius:8px;background:#182235;border:1px solid #24324A;text-align:center;font-size:8.4px;font-weight:600;">Reset Pairing</div>
                        </div>
                      </div>
                      <div class="m-surface" style="border-radius:12px;padding:11px;display:flex;flex-direction:column;justify-content:space-between;">
                        <div style="display:grid;gap:5px;">
                          <div style="font-size:8px;font-weight:700;letter-spacing:0.11em;color:#00E5A0;">IZIN OVERLAY &amp; LAYAR KUNCI</div>
                          <div style="font-size:8.8px;font-weight:600;color:#00E5A0;">✓ Izin Overlay: AKTIF (tampil di atas HDMI)</div>
                          <div style="padding:4px;border-radius:8px;background:#182235;border:1px solid #24324A;text-align:center;font-size:8.4px;font-weight:600;">Buka Pengaturan Overlay</div>
                          <div style="font-size:8px;color:#94A3B8;line-height:1.3;">Kontrol Remote TV (Power, Volume, D-Pad, &amp; Input HDMI) tersedia langsung dari HP Kasir.</div>
                          <div style="font-size:8px;color:#94A3B8;">Wallpaper Layar Kunci: Default Dark Gaming</div>
                        </div>
                        <div style="display:grid;grid-template-columns:repeat(2,1fr);gap:5px;margin-top:6px;">
                          <div style="padding:4px;border-radius:8px;background:#182235;border:1px solid #24324A;text-align:center;font-size:8.4px;font-weight:600;">Tes Overlay</div>
                          <div style="padding:4px;border-radius:8px;background:#182235;border:1px solid #24324A;text-align:center;font-size:8.4px;font-weight:600;">Pratinjau Kunci</div>
                        </div>
                      </div>
                    </div>
                    <div style="font-size:7.5px;color:#64748B;text-align:center;margin-top:5px;">Crafted by fizzar • RentalKu TV v2.4.4</div>
                  </div>
                </div>
              </div>
            </div>`,
        },
        {
          tab: "Notif Mulai",
          title: "Overlay mulai & tambah waktu di atas HDMI",
          desc: "Saat kasir memulai sesi atau menambah durasi, banner notifikasi mengambang halus di pojok kanan atas tampilan HDMI konsol tanpa memutus fokus permainan.",
          points: [
            "Tampil langsung di atas input HDMI konsol (PS3 / PS4 / PS5 / Xbox / Switch)",
            "Menyebutkan durasi dan nama pelanggan secara otomatis agar transparan",
            "Durasi tampil overlay dapat diatur bebas dari HP Kasir (5–60 detik)",
          ],
          html: tvHdmiOverlayFrame({
            accent: "#00E5A0",
            title: "Waktu bermain 60 menit",
            subtitle: "Selamat bermain, candra!",
          }),
        },
        {
          tab: "Pengingat Sisa",
          title: "Pengingat otomatis menjelang waktu habis",
          desc: "Pemain tidak lagi kaget saat layar tiba-tiba terkunci. RentalKu mengirim peringatan sisa menit secara otomatis sesuai jadwal yang kamu atur di Setelan.",
          points: [
            "Jadwal pengingat kustom (misalnya sisa 15, 10, dan 5 menit terakhir)",
            "Aksen warna berubah tegas saat sisa waktu memasuki 5 menit terakhir",
            "Kasir juga bisa mengirim pesan kustom kapan saja (mis. pesanan minuman siap)",
          ],
          html: tvHdmiOverlayFrame({
            accent: "#FB7185",
            title: "Sisa waktu 5 menit lagi",
            subtitle: "Hubungi kasir jika ingin menambah waktu bermain.",
          }),
        },
        {
          tab: "Layar Kunci",
          title: "Layar kunci penuh otomatis saat waktu habis",
          desc: "Begitu detik terakhir habis, layar HDMI langsung tertutup layar kunci 16:9 penuh disertai bunyi chime halus — dan otomatis terbuka kembali saat sesi baru dimulai.",
          points: [
            "Menutup tampilan game HDMI sepenuhnya tanpa mematikan mesin konsol secara paksa",
            "Mendukung tema Default Dark Gaming maupun poster wallpaper 16:9 kustom",
            "Fitur penyelamat darurat: tekan OK/Enter 7× cepat di remote TV bila HP kasir mati",
          ],
          html: `
            <div class="tv-item">
              <div class="tv-shell">
                <div class="tv-scaler">
                  <div class="tv-viewport" style="display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#0B1324 0%,#14102C 52%,#0A202A 100%);">
                    <div style="position:absolute;inset:0;background:rgba(6,10,20,0.58);"></div>
                    <div style="position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;text-align:center;padding:0 24px;">
                      <span style="padding:4px 15px;border-radius:999px;font-size:11.5px;font-weight:700;letter-spacing:0.14em;color:#00E5A0;border:2px solid #00E5A0;background:rgba(12,24,38,0.72);margin-bottom:13px;">PS4 1</span>
                      <div style="font-size:29px;font-weight:900;color:#FFFFFF;letter-spacing:-0.02em;">WAKTU HABIS</div>
                      <div style="margin-top:9px;font-size:12.5px;color:#E2E8F0;line-height:1.5;">Terima kasih sudah bermain di RentalKu.<br/>Silakan hubungi kasir untuk tambah waktu.</div>
                    </div>
                    <div style="position:absolute;bottom:13px;right:18px;z-index:2;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:12px;font-weight:600;color:#94A3B8;">08:05</div>
                  </div>
                </div>
              </div>
            </div>`,
        },
      ],
    };
  }

  function initInteractiveStage() {
    document.body.insertAdjacentHTML("afterbegin", SVG_SPRITE);

    const mount = document.getElementById("stage-mockup-mount");
    const tabsEl = document.getElementById("stage-feature-tabs");
    const stepEl = document.getElementById("stage-step");
    const titleEl = document.getElementById("stage-title");
    const descEl = document.getElementById("stage-desc");
    const pointsEl = document.getElementById("stage-points");
    const prevBtn = document.getElementById("stage-prev");
    const nextBtn = document.getElementById("stage-next");
    const prevBtnM = document.getElementById("stage-prev-m");
    const nextBtnM = document.getElementById("stage-next-m");
    const dotsEl = document.getElementById("stage-dots");
    const swipeArea = document.getElementById("stage-swipe-area");
    const deviceBtns = document.querySelectorAll("#stage-device-switch .device-btn");

    if (!mount || !tabsEl) return;

    const catalog = createScreens();
    let activeDevice = "kasir";
    let activeIndex = 0;
    let tvObserver = null;

    function syncTvScale() {
      const scaler = mount.querySelector(".tv-scaler");
      if (!scaler) return;
      const apply = () => {
        const w = scaler.clientWidth;
        if (w > 0) scaler.style.setProperty("--tv-scale", String(w / 522));
      };
      apply();
      if (tvObserver) tvObserver.disconnect();
      if (window.ResizeObserver) {
        tvObserver = new ResizeObserver(apply);
        tvObserver.observe(scaler);
      }
    }

    function renderTabs() {
      const list = catalog[activeDevice];
      tabsEl.innerHTML = list
        .map(
          (item, idx) =>
            `<button type="button" class="ftab-btn${idx === activeIndex ? " active" : ""}" data-idx="${idx}">${item.tab}</button>`
        )
        .join("");

      tabsEl.querySelectorAll(".ftab-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeIndex = Number(btn.dataset.idx) || 0;
          updateStage();
        });
      });

      if (dotsEl) {
        dotsEl.innerHTML = list
          .map(
            (_, idx) =>
              `<button type="button" class="stage-dot${idx === activeIndex ? " active" : ""}" data-idx="${idx}" aria-label="Layar ${idx + 1}"></button>`
          )
          .join("");
        dotsEl.querySelectorAll(".stage-dot").forEach((dot) => {
          dot.addEventListener("click", () => {
            activeIndex = Number(dot.dataset.idx) || 0;
            updateStage();
          });
        });
      }
    }

    function updateStage() {
      const list = catalog[activeDevice];
      const item = list[activeIndex];
      const prefix = activeDevice === "kasir" ? "HP KASIR" : "ANDROID TV";
      const num = String(activeIndex + 1).padStart(2, "0");
      const total = String(list.length).padStart(2, "0");

      deviceBtns.forEach((b) => b.classList.toggle("active", b.dataset.device === activeDevice));
      tabsEl.querySelectorAll(".ftab-btn").forEach((b, idx) => {
        const isAct = idx === activeIndex;
        b.classList.toggle("active", isAct);
        if (isAct && tabsEl.scrollWidth > tabsEl.clientWidth) {
          const targetLeft = b.offsetLeft - (tabsEl.clientWidth - b.clientWidth) / 2;
          tabsEl.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
        }
      });
      if (dotsEl) {
        dotsEl.querySelectorAll(".stage-dot").forEach((d, idx) => d.classList.toggle("active", idx === activeIndex));
      }

      if (stepEl) stepEl.textContent = `${prefix} • ${num} / ${total}`;
      if (titleEl) titleEl.textContent = item.title;
      if (descEl) descEl.textContent = item.desc;
      if (pointsEl) {
        pointsEl.innerHTML = item.points.map((p) => `<li><span>${p}</span></li>`).join("");
      }

      // Trigger crisp fade+lift transition on mount
      mount.style.animation = "none";
      mount.innerHTML = item.html;
      syncTvScale();
      void mount.offsetWidth;
      mount.style.animation = "stageFadeIn 0.22s ease-out";
    }

    deviceBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const nextDevice = btn.dataset.device;
        if (nextDevice && nextDevice !== activeDevice) {
          activeDevice = nextDevice;
          activeIndex = 0;
          renderTabs();
          updateStage();
        }
      });
    });

    function stepBy(delta) {
      const list = catalog[activeDevice];
      let next = activeIndex + delta;
      if (next >= list.length) {
        activeDevice = activeDevice === "kasir" ? "tv" : "kasir";
        activeIndex = 0;
        renderTabs();
      } else if (next < 0) {
        activeDevice = activeDevice === "kasir" ? "tv" : "kasir";
        activeIndex = catalog[activeDevice].length - 1;
        renderTabs();
      } else {
        activeIndex = next;
      }
      updateStage();
    }

    if (prevBtn) prevBtn.addEventListener("click", () => stepBy(-1));
    if (nextBtn) nextBtn.addEventListener("click", () => stepBy(1));
    if (prevBtnM) prevBtnM.addEventListener("click", () => stepBy(-1));
    if (nextBtnM) nextBtnM.addEventListener("click", () => stepBy(1));

    if (swipeArea) {
      let startX = 0;
      let startY = 0;
      swipeArea.addEventListener(
        "touchstart",
        (e) => {
          if (e.touches.length === 1) {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
          }
        },
        { passive: true }
      );
      swipeArea.addEventListener(
        "touchend",
        (e) => {
          if (e.changedTouches.length === 1) {
            const dx = e.changedTouches[0].clientX - startX;
            const dy = e.changedTouches[0].clientY - startY;
            if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.3) {
              stepBy(dx < 0 ? 1 : -1);
            }
          }
        },
        { passive: true }
      );
    }

    window.addEventListener("resize", syncTvScale);

    renderTabs();
    updateStage();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initInteractiveStage);
  } else {
    initInteractiveStage();
  }
})();
