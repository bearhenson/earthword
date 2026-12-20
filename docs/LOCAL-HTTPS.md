Local HTTPS testing for Earthword. Notion is the master copy of this guide.

## Ready on Scott's Mac

The HTTPS preview is configured and running. The development CA is trusted in Scott's login keychain. Scott confirmed that the CA is installed and fully trusted on both the iPhone and iPad mini, that the HTTPS preview loads on both over the local network, and that sounds now work (20 December 2026).

- Mac: https://localhost:8443/
- iPhone and iPad on the Mac's Wi-Fi: https://Scotts-MacBook-Air-2.local:8443/
- Wi-Fi address fallback: https://192.168.4.207:8443/

Use the HTTPS address for gameplay, clipboard, sharing and home-screen tests. Each browser origin has its own saved progress, so the new address starts separately from HTTP and the live site. Use one address consistently during testing.

## One-time installation on each iPhone and iPad

Repeat all these steps on each device.

1. Open Safari and visit http://192.168.4.207:8765/earthword-local-ca.cer while on the Mac's Wi-Fi. This downloads only the public development CA certificate. An alternative is to AirDrop the public earthword-local-ca.cer file from the Mac (location below).
2. Allow the configuration profile download.
3. Open Settings > Profile Downloaded. If that entry is absent, look in Settings > General > VPN & Device Management for the downloaded profile.
4. Open the mkcert certificate profile, tap Install and enter the device passcode on the device if requested. Finish installation.
5. Go to Settings > General > About > Certificate Trust Settings. Enable full trust for the mkcert root identifying scotthenson@Scotts-MacBook-Air-2.local (Scott Henson), and confirm.
6. Return to Safari and open https://Scotts-MacBook-Air-2.local:8443/ (or the IP fallback above). It should open without a certificate warning. If it does not, check the profile, full-trust switch and exact address; do not bypass a privacy warning.
7. Try a Practice round and the Copy result action after completing a puzzle. Native sharing and home-screen behavior still need actual-device verification.

Install only this development CA. It can validate certificates issued using the CA's private key, which stays on the Mac. If checking certificate details during installation, its SHA-256 fingerprint is:

BA:0B:1B:48:12:6B:AD:12:8E:56:5D:9E:B5:CE:33:1A:13:3F:E7:86:E3:F9:8C:3C:F2:07:BE:67:E4:1C:AB:3F

## Using with Claude Code

The setup belongs to this Mac, not to an assistant. Claude Code can use the same repository, certificates and device trust without reinstalling them. Read CLAUDE.md and this guide, sync the master Notion docs, and check whether port 8443 is already serving the preview. Reuse a running server; if it has stopped, run python3 tools/serve.py from this repository. Keep working on codex/responsive-design-audit and refresh the same HTTPS URL after edits. Never start both assistants on the checkout at once or regenerate the CA during a handoff.

## Starting and stopping the preview

In Terminal, from the Earthword repository:

```sh
python3 tools/serve.py
```

Leave the Mac awake. When started in Terminal, Ctrl-C stops the preview. If an assistant started it in a managed terminal session, ask the assistant to stop that session. Do not start a second copy while port 8443 is already in use. Refresh after local edits; the server follows files on the checked-out branch.

The server listens on Wi-Fi at port 8443. It serves an explicit set of public game assets through a temporary directory, plus the public CA certificate. It does not serve the repository directory, Git metadata, Markdown, private keys or the Notion integration repo. It is a local development server, not a production host. No router port forwarding or public tunnel is used.

The existing HTTP preview on port 8765 is temporarily available to download the public certificate. It may be stopped once both devices have installed it. If that HTTP process or its temporary directory is gone, AirDrop the public .cer file instead of serving the certificate folder.

## Certificates and trust

All certificate material stays outside Git, in:

~/Library/Application Support/Earthword Preview/

- earthword-local-ca.cer: public CA certificate for installation on the devices; safe to transfer.
- server.pem: public server certificate.
- server-key.pem: private server key; never transfer or commit.
- ca/rootCA.pem: public CA certificate in PEM format.
- ca/rootCA-key.pem: private CA key; never transfer or commit.

The certificate folder and CA folder are owner-only, and private keys have owner-only read/write permissions. Never serve the certificate directory itself. The project ignores .pem, .key and .cer files as an additional guard.

mkcert 1.4.4 was installed using Homebrew. System-wide mkcert -install required an administrator password, so the CA was instead trusted in Scott's login keychain using macOS security add-trusted-cert. No administrator password was collected.

The server certificate covers localhost, 127.0.0.1, ::1, Scotts-MacBook-Air-2.local and 192.168.4.207. It expires on 20 March 2029. If the Mac's address changes, prefer its .local name. Regenerate the server certificate if its names change or it expires; retain the same CA so the devices do not need a new root installation:

```sh
preview_cert_dir="$HOME/Library/Application Support/Earthword Preview"
env CAROOT="$preview_cert_dir/ca" mkcert \
  -cert-file "$preview_cert_dir/server.pem" \
  -key-file "$preview_cert_dir/server-key.pem" \
  localhost 127.0.0.1 ::1 Scotts-MacBook-Air-2.local 192.168.4.207
chmod 600 "$preview_cert_dir/server-key.pem"
```

Replace the IP or hostname in that command if they changed, then restart the HTTPS server. Never regenerate the CA just to renew the server certificate.

When local testing is no longer needed, stop the servers and remove the mkcert profile from Settings > General > VPN & Device Management on each mobile device. The Mac's development CA can be removed from its login keychain using Keychain Access.

## Verification and remaining work

- python3 tools/test-serve.py passes: the preview includes only public assets and the public CA; local edits remain visible.
- Mac HTTPS requests to localhost, its .local name and Wi-Fi IP returned 200 with certificate verification enabled. localhost also passed using the Mac's normal trust.
- Requests for .git/HEAD and server-key.pem returned 404.
- The public certificate download returned 200.
- Scott confirmed installation, full trust, local-network reachability and working sounds on the iPhone and iPad mini on 20 December 2026. This is user-reported device verification.
- Clipboard, native sharing, home-screen mode and responsive design acceptance remain pending. An actual Claude Code session has not been exercised here; it uses the same local tools and files.

Reference instructions: [Apple certificate trust](https://support.apple.com/en-us/102390) and [mkcert](https://github.com/FiloSottile/mkcert).
