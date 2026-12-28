# Snapper (75% Quota)

Configuring **Snapper** with a `75%` `SPACE_LIMIT`, Btrfs quotas, and the rollback workflow with `grub-btrfs`.

## Reference Files

- [`etc/snapper-root`](https://github.com/annmaro/void-material/blob/main/etc/snapper-root)
- [`grub/grub-btrfs.config`](https://github.com/annmaro/void-material/blob/main/grub/grub-btrfs.config)

## Configuring Snapper & Quotas

<!-- Document snapper create-config, Btrfs quota enablement, and SPACE_LIMIT=0.75 tuning here. -->

## Common Snapshot Commands

```sh
sudo snapper -c root list
sudo snapper -c root create -d "pre-update"
```

## Rollback Flow

<!-- Document booting into a read-only snapshot from GRUB and rolling back cleanly. -->
