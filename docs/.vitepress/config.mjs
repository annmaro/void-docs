import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Void Linux Guide',
  description: 'Personal reproducible Void Linux + Btrfs + MangoWM setup',

  base: '/void-docs/',
  lastUpdated: true,

  themeConfig: {
    search: {
      provider: 'local'
    },

    nav: [
      { text: 'Guide', link: '/01-base-install/disks-btrfs' },
      { text: 'Config Repo', link: 'https://github.com/annmaro/void-material' },
      { text: 'GitHub', link: 'https://github.com/annmaro/void-docs' }
    ],

    sidebar: [
      {
        text: '1. Base Installation',
        items: [
          { text: 'Disks & Btrfs Subvolumes', link: '/01-base-install/disks-btrfs' },
          { text: 'Chroot & Base System', link: '/01-base-install/chroot-install' },
          { text: 'Bootloader (GRUB / UEFI)', link: '/01-base-install/bootloader' }
        ]
      },
      {
        text: '2. Snapshots & Kernel',
        items: [
          { text: 'Snapper (75% Quota)', link: '/02-snapshots-kernel/snapper' },
          { text: 'Zen Kernel from Source', link: '/02-snapshots-kernel/zen-kernel' }
        ]
      },
      {
        text: '3. System & Services',
        items: [
          { text: 'Networking (iwd + NM)', link: '/03-system-services/networking' },
          { text: 'PipeWire, Zram & OOM', link: '/03-system-services/audio-power' },
          { text: 'OpenSSH, GVfs & Avahi', link: '/03-system-services/ssh-mdns' }
        ]
      },
      {
        text: '4. Desktop (MangoWM)',
        items: [
          { text: 'MangoWM & Core Plumbing', link: '/04-desktop-mango/mangowm' },
          { text: 'Quickshell & Wallpapers', link: '/04-desktop-mango/quickshell' },
          { text: 'Apps & CLI Tools', link: '/04-desktop-mango/apps-cli' }
        ]
      },
      {
        text: '5. Packages & Homelab',
        items: [
          { text: 'Custom xbps-src Packages', link: '/05-packages-homelab/custom-packages' },
          { text: 'Docker Homelab Stack', link: '/05-packages-homelab/homelab-docker' },
          { text: 'Kopia & gocryptfs Vault', link: '/05-packages-homelab/backups-vault' }
        ]
      }
    ],

    outline: {
      level: [2, 3],
      label: 'On this page'
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/annmaro/void-docs' }
    ]
  }
})
