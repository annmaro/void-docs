# Custom xbps-src Packages

Building and installing custom packages from `void-packages` using `xbps-src` templates (`awww`, `gslapper`, `waytrogen`).

## Reference Files

- [`srcpkgs/gslapper/template`](https://github.com/annmaro/void-material/blob/main/srcpkgs/gslapper/template)
- [`srcpkgs/waytrogen/template`](https://github.com/annmaro/void-material/blob/main/srcpkgs/waytrogen/template)
- [`custom-packages.txt`](https://github.com/annmaro/void-material/blob/main/custom-packages.txt)
- [`install.sh`](https://github.com/annmaro/void-material/blob/main/install.sh)

## Bootstrapping `void-packages`

```sh
./install.sh --custom
```

## Updating Custom Templates

<!-- Document bumping versions, updating checksums, rebuilding via xbps-src pkg, and installing from hostdir/binpkgs here. -->
