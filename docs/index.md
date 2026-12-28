---
layout: home

hero:
  name: "Void Linux"
  text: "Btrfs + MangoWM Setup"
  tagline: "Step-by-step documentation from partitioning disks to a reproducible daily driver."
  actions:
    - theme: brand
      text: Start Installing
      link: /01-base-install/disks-btrfs
    - theme: alt
      text: View Config Repo
      link: https://github.com/annmaro/void-material

features:
  - title: Btrfs & Snapper
    details: Subvolume layout (@, @home, @snapshots, @var_log) with 75% space limits and bootable GRUB snapshots.
  - title: Runit & Lean Plumbing
    details: Native Void service management with zramen, earlyoom, PipeWire low-latency, and iwd + NetworkManager.
  - title: Wayland & Custom Packages
    details: MangoWM, custom Quickshell widgets, Zen kernel builds, and xbps-src templates.
---
