#!/bin/sh
set -eu
cd /home/admin/Projects/heroesTournament
rm -rf .next
tar -xzf next-build.tgz
rm next-build.tgz
pm2 restart heroes-web
