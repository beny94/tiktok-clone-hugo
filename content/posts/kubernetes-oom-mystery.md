---
title: "Misteri Crash Mendadak Pod Kubernetes di Jam Sibuk"
date: 2026-12-13T10:00:00+07:00
author: "@benyputrapetir"
tags: ["kubernetes", "devops", "troubleshooting"]
likes: "2.4k"
comments: "142"
bookmarks: "890"
shares: "320"
bg_gradient: "linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #311042 100%)"
media_type: "aerial"
media_url: "media/server-aerial.jpg"
audio_title: "petir.biz.id - Original Sound: DevOps Horror Stories"
summary: "Pod OOMKilled di jam 12 siang tanpa ada lonjakan traffic drastis. Setelah dicek, ternyata memory leak di goroutine yang gak pernah di-close."
---

Pernah gak ngalamin pod tiba-tiba restart sendiri dan statusnya `OOMKilled` pas lagi jam makan siang?

Padahal traffic biasa aja. Setelah diinvestigasi pake pprof:
1. Ada leak di HTTP client response body yang lupa di-close: `defer resp.Body.Close()`.
2. Connection pool bengkak secara eksponensial.
3. Kubelet langsung kirim sinyal SIGKILL begitu lewat batas `limits.memory`.

Pelajaran berharga: selalu pasang `timeout` dan jangan remehkan `defer resp.Body.Close()`.
