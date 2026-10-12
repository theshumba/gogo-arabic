# Complete local game launcher

The final complete edition serves only on 127.0.0.1:3248. It uses the real compiled normal/demo entry and borrows the existing immutable media files directly. This launch layer copies no media and creates no symlinks. The current game on 3001, exploration preview on 3247 and other local tools are independent.

Root supplies the exact final-product.json path and SHA256 after the complete artifact and native worker have been composed. The server requires kind campaign-complete-local-playable-product, actualProductCompiled true and published false. Its final-served-files.json must be beside that product. Every declared public file has an actual repo-relative backing path, exact SHA256, byte size and borrowed flag. Backing files must belong to this product's site, the native edition's private supplements or the original compiled preview's site.

Start the server from the repo with:

```sh
node --max-old-space-size=128 scripts/campaignCompletePlayableProductServe.mjs .local/campaignCompletePlayableProduct/builds/<run>/final-product.json <sha256>
```

The server checks the metadata pins and streams each backing file through SHA256 before it listens. Requests recheck the file identity, size, timestamps and absence of symlinks. Only GET and HEAD are allowed. Successful responses include X-GoGo-Content-SHA256, X-Content-SHA256, the exact product hash and a SHA256 ETag. /, /opening and /game open the title/selected mode entry. /save-load?mode=normal or demo redirects to that mode's recovery panel; an unspecified mode returns to the title. /sw.js has JavaScript MIME and Service-Worker-Allowed: /. An occupied 3248 address is refused, without stopping anything.

Generate the Desktop shortcut once with:

```sh
node scripts/campaignCompletePlayableProductLauncher.mjs .local/campaignCompletePlayableProduct/builds/<run>/final-product.json <sha256>
```

This writes GoGo Arabic - Complete Local Game.command with exclusive creation, so an existing file is never overwritten. It also writes the exact launcher manifest and construction receipt under .local/campaignCompletePlayableProduct/launch/. Generation starts no server and opens no browser.

When the owner double-clicks, the shortcut checks the product, inventory and server script hashes, checks that Firefox is available, and probes only 3248. It starts its own pinned server if that address is absent, or reuses the matching final product already running there. It refuses any other app or product. It then opens the title in Firefox, where Play normally and Explore everything remain separate. Server logs from a shortcut start stay in the private launch folder.

Only these two new scripts, this handoff and the private launch folder belong to this task. The immutable product, compiler, media, native worker and source packets are borrowed inputs owned elsewhere. No browser, test suite, play-through or full build was run by this worker. The launch source packet records exact owned hashes and the closed construction child. Desktop creation and server startup wait for Root's actual final product; installation, offline behavior and player acceptance are not established by generating a shortcut.
