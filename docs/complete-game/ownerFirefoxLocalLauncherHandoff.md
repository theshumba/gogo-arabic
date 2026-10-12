# One local Firefox launcher

The repo launcher and both existing Desktop shortcuts now use the owner's current game at http://localhost:3001/. The Complete Game shortcut defaults to /?mode=normal, where the existing title offers the normal game and exploration. Explore Everything explicitly adds --demo. All three original command files and executable modes are privately preserved.

The launcher never runs a build, package command, install, art generator or proxy. It reads the current dist/index.html and checks its local compiled module. Before opening Firefox it requires HTTP200 with the exact current index SHA on3001. Both IPv4 and IPv6 are checked, so a different project on localhost fails plainly. It never switches port or stops an existing server.

If no server exists, the separately declared startup path runs only the installed Node/Vite7.3.1 preview with a private native config,127.0.0.1:3001,strictPort,no Root plugins/proxy and no automatic browser open. The detached owned preview may outlive the launcher. Each startup log is capped at64KiB and at most16 small startup records are allowed. A failed startup can stop only the handle it just created. No owner save or browser permission is read or changed. Firefox is the only browser target; missing Firefox or compiled files fails plainly.

Actual read-only ./Open Gogo Arabic.command --status closed0, tool3b096d. Existing3001 returned HTTP200 and exact current index152586c5686dd02f7b1c4d4682eb6535bffecbcc2af40cdf1f4c3b973d1cb08b,4530 bytes. IPv6::1 was absent. actualServerStarted,actualFirefoxOpened,actualBuild and actualSaveAccess were all false. The six owner files and current compile remain exact.

Narrow source fixtures passed14/14, actual green tool4bffa0, with no browser, server, game, network requests or save access. The retained redcedebf had13 passes and one old-wrapper failure. Cases cover exact-byte HTTP admission,localhost conflicts,normal/demo/status routing,missing prerequisites,startup failure,owned-only cleanup,changed compile,preview-only arguments and bounded logs. Successful absent-port startup and Firefox opening are source fixtures only. They were deliberately not invoked while the owner's3001 server and Firefox were running.

Root owns the local Git checkpoint and any later manual launcher use. Exact owned paths are in ownerFirefoxLocalLauncherOwnedFiles.json; Desktop aliases are listed separately from repo checkpoint files. The source receipt/private inventory retain the original commands and actual red/green/status tools. Post-freeze raw tool audit files remain outside the frozen inventory. No current game was restarted, no browser was controlled and no full-game or native/human acceptance is inferred.

Read-only status:

    ./Open\ Gogo\ Arabic.command --status

Source freeze check:

    node scripts/ownerFirefoxLocalLauncherFreeze.mjs --check
