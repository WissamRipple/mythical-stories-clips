#!/bin/bash
# studio/publish.sh <slug>  - puts the finished video on the throw-away branch "upload" and prints its public link.
# The branch holds only the latest video, so the repository does not grow. Long videos have their own branch, "upload-long".
set -e; cd "$(dirname "$0")/.."; f="build/$1/$1.mp4"; test -s "$f"
b=$(git hash-object -w "$f"); l=$(printf '100644 blob %s\t%s.mp4' "$b" "$1"); j="build/$1/thumb.jpg"
if test -s "$j"; then k=$(git hash-object -w "$j"); l=$(printf '%s\n100644 blob %s\t%s.jpg' "$l" "$k" "$1"); fi
t=$(printf '%s\n' "$l" | git mktree); c=$(git commit-tree "$t" -m "Upload $1")
B=upload; if grep -q '"format": "long"' "episodes/$1/script.json"; then B=upload-long; fi
git push -q -f origin "$c:refs/heads/$B"
echo "https://raw.githubusercontent.com/WissamRipple/mythical-stories-clips/$c/$1.mp4"
if test -s "$j"; then echo "thumbnail: https://raw.githubusercontent.com/WissamRipple/mythical-stories-clips/$c/$1.jpg"; fi
