---
title: "Kenapa Bastion Host Masih Jadi Standar Akses Server GCP?"
date: 2026-12-12T15:30:00+07:00
author: "@benyputrapetir"
tags: ["gcp", "security", "cloud", "bastion"]
likes: "1.8k"
comments: "98"
bookmarks: "640"
shares: "180"
bg_gradient: "linear-gradient(135deg, #09203f 0%, #537895 100%)"
media_type: "gif"
media_url: "media/matrix-code.gif"
audio_title: "petir.biz.id - Original Sound: Cloud Security Tips"
summary: "Jangan buka port 22 ke public internet! Bastion host + IAP (Identity-Aware Proxy) bikin akses server jauh lebih aman tanpa IP publik."
---

Banyak yang masih attach External Public IP ke VM database atau backend service cuma biar gampang di-SSH.

Ini bahaya banget! Bot scanner port di internet itu scanning 24/7.

Cara yang benar:
- Taruh VM di Private Subnet (tanpa External IP).
- Gunakan Bastion Jump Host atau GCP Cloud IAP Tunneling.
- Auth pakai IAM credentials + SSH key rotation.

Tidur jadi lebih nyenyak tanpa takut kena brute-force attack!
