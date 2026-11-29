#!/usr/bin/env bash
if [[ $2 == 'npm' ]]
then
	npm publish --tag "${3-latest}"
	git restore dist/all.min.js
elif [[ $2 == 'gh' ]]
then
	gsed -n "/## v$1/,/##/{/^## .*/d;/./,\$!d;p}" CHANGELOG.md > release-notes.md
	gh release create "$1" -F release-notes.md -t "v$1" --verify-tag --latest="${3-true}"
	rm release-notes.md
else
	node --run lint && node --run test && node --run test:real && node --run build
	if [[ $? -eq 0 ]]
	then
		gsed -i -E "s/\"version\": \".+\"/\"version\": \"$1\"/" package.json
		git add -A
		git commit -m "chore: bump version to $1"
		git push
		git tag "$1"
		git push origin "$1"
	fi
fi
