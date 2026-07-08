#!/bin/bash
set -e

git add .
git commit -m "Deploy portfolio"
git branch -M main
git remote add origin https://github.com/tu-usuario/tu-repo.git 2>/dev/null || true
git push -u origin main
