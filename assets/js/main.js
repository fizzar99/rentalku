(function () {
  "use strict";

  const CONFIG = {
    owner: "fizzar99",
    repo: "rentalku",
    defaultKasirUrl: "https://github.com/fizzar99/rentalku/releases/download/v2.5.4/RentalKu_Kasir_v2.5.4_release.apk",
    defaultTvUrl: "https://github.com/fizzar99/rentalku/releases/download/v2.5.4/RentalKu_TV_v2.4.4_release.apk",
  };

  function detectGitHubRepo() {
    if (CONFIG.owner && CONFIG.repo) {
      return { owner: CONFIG.owner, repo: CONFIG.repo };
    }
    const host = window.location.hostname;
    if (host.endsWith(".github.io")) {
      const owner = host.replace(".github.io", "");
      const segments = window.location.pathname.split("/").filter(Boolean);
      const repo = segments[0] || "";
      if (owner && repo) return { owner, repo };
    }
    return null;
  }

  function formatBytes(bytes) {
    return bytes ? (bytes / (1024 * 1024)).toFixed(2) + " MB" : "";
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    setTimeout(() => el.classList.remove("show"), 2200);
  }

  async function hydrateDownloads() {
    const repoInfo = detectGitHubRepo();
    const kasirBtn = document.getElementById("kasir-download-btn");
    const tvBtn = document.getElementById("tv-download-btn");
    const kasirVer = document.getElementById("kasir-ver");
    const tvVer = document.getElementById("tv-ver");
    const releasesLink = document.getElementById("releases-link");
    const tvPreview = document.getElementById("tv-url-preview");
    const copyBtn = document.getElementById("copy-tv-url");

    if (!kasirBtn || !tvBtn) return;

    let tvDirectUrl = CONFIG.defaultTvUrl;
    kasirBtn.href = CONFIG.defaultKasirUrl;
    tvBtn.href = tvDirectUrl;

    if (repoInfo) {
      if (releasesLink) {
        releasesLink.href = `https://github.com/${repoInfo.owner}/${repoInfo.repo}/releases`;
      }
      try {
        const res = await fetch(`https://api.github.com/repos/${repoInfo.owner}/${repoInfo.repo}/releases/latest`);
        if (res.ok) {
          const release = await res.json();
          const assets = Array.isArray(release.assets) ? release.assets : [];
          const kasirApk = assets.find((a) => /kasir.*\.apk$/i.test(a.name));
          const tvApk = assets.find((a) => /tv.*\.apk$/i.test(a.name));

          if (kasirApk) {
            kasirBtn.href = kasirApk.browser_download_url;
            const match = kasirApk.name.match(/v\d+\.\d+\.\d+/i);
            if (kasirVer) kasirVer.textContent = `${match ? match[0] : release.tag_name} • ${formatBytes(kasirApk.size)}`;
          }
          if (tvApk) {
            tvBtn.href = tvApk.browser_download_url;
            tvDirectUrl = tvApk.browser_download_url;
            const match = tvApk.name.match(/v\d+\.\d+\.\d+/i);
            if (tvVer) tvVer.textContent = `${match ? match[0] : release.tag_name} • ${formatBytes(tvApk.size)}`;
          }
        }
      } catch (_) {
        // Offline / rate-limited fallback uses default URLs cleanly
      }
    }

    if (tvPreview) {
      tvPreview.textContent = tvDirectUrl.replace(/^https?:\/\//, "");
    }

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(tvDirectUrl);
          showToast("Link APK TV berhasil disalin!");
        } catch (_) {
          showToast("Salin manual dari tombol Download APK TV");
        }
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    hydrateDownloads();
  });
})();
