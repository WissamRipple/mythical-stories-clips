#!/bin/bash
# studio/publish.sh <slug>  - puts the finished video on the throw-away branch "upload" and prints its public link.
# The branch holds only the latest video, so the repository does not grow.
set -e; cd "$(dirname "$0")/.."; f="build/$1/$1.mp4"; test -s "$f"
b=$(git hash-object -w "$f"); t=$(printf '100644 blob %s\t%s.mp4\n' "$b" "$1" | git mktree); c=$(git commit-tree "$t" -m "Upload $1")
git push -q -f origin "$c:refs/heads/upload"
echo "https://raw.githubusercontent.com/WissamRipple/mythical-stories-clips/$c/$1.mp4"
