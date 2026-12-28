# Zen Kernel from Source

Building, installing, and updating a custom **zen-kernel** from source with `dracut` and GRUB updates.

## Reference Files

- [`kernel/build-kernel.sh`](https://github.com/annmaro/void-material/blob/main/kernel/build-kernel.sh)
- [`kernel/.config`](https://github.com/annmaro/void-material/blob/main/kernel/.config)
- [`install.sh`](https://github.com/annmaro/void-material/blob/main/install.sh)

## Cloning & Building

```sh
git clone -b 7.3/main https://github.com/zen-kernel/zen-kernel.git ~/src/zen-kernel
./install.sh --kernel
```

## Updating the Kernel

<!-- Document pulling updates, running make olddefconfig, rebuilding, and cleaning old kernel versions here. -->
