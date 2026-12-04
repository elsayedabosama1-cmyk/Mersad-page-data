set -e
F=file-01M8XPMZGMD4255JE3KPJN26DT; TS=$(date +%s)
B=$(tools file build --file-id $F --operation-id mcc-r-$TS --path /downloads/mersad --json)
S=$(echo "$B" | jq -r .state); R=$(echo "$B" | jq -r '.revisionId // .draftRevisionId')
[ "$S" = "SUCCEEDED" ] || [ "$S" = "READY" ] || [ "$S" = "SUCCESS" ] || { echo "build state=$S"; echo "$B" | jq -c '{failure,diagnostics}'; exit 1; }
G=$(tools file read --file-id $F --json | jq -r .generation)
tools file publish --file-id $F --generation "$G" --operation-id mcc-p-$TS --revision-id "$R" --preview-images '[]' --json | jq -c '{state,generation,publishedRevisionId,access}'
