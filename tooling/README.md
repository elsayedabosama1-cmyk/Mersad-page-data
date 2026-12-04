Rebuild after a sandbox reset (no secrets in this folder).
1. vault write-file for: GitHub token - mersad-command v2, Google AI Studio API key v2, Mirsad private dashboard passphrase.
2. tools file checkout --file-id file-01M8XPMZGMD4255JE3KPJN26DT --path /downloads/mersad (restores File source), or copy tooling/mersad-src there.
3. Copy tooling/refresh/* to /downloads/refresh; tooling/refresh.sh (tools box) to /tmp/refresh.sh.
4. Cycle: python3 gen.py && bash memsync.sh && bash encsync.sh; then bash /tmp/refresh.sh (build + publish PRIVATE).
