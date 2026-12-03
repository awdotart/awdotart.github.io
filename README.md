# Adrian Romero — Personal Website

This repository contains my personal website, built with plain HTML, CSS, and JavaScript.

## Overview

The site is organized into three main pages:

- `index.html` — Main academic profile (physics, current status, papers).
- `beyond-physics.html` — Beyond Physics content (cycling, travel, Xima, videos, cocktails, and art highlights).
- `arte.html` — AW Art page with full art galleries.

## Main Features

- Responsive layout for desktop and mobile.
- Sticky header/navigation.
- Auto-play carousels with manual controls.
- Separate art page for easy sharing.
- Xima section with:
  - Official website button
  - Play Xima button
  - YouTube videos button
  - Scientific Xima PDF download

## Project Structure

- `index.html` — Home / science profile
- `beyond-physics.html` — General/lifestyle sections
- `arte.html` — Art galleries
- `process.html` — Art videos and comparisons
- `assets/css/` — Light theme and original stylesheet
- `assets/js/` — Carousels and interactions
- `images/profile/` — Portraits and campus images
- `images/art/` — Gallery and process images, grouped by technique
- `images/beyond-physics/` — Cycling, photography, Xima, cocktails, and video thumbnails
- `documents/` — CV and Scientific Xima PDF
- `papers/`, `posters/`, `talks/`, `events/`, `videos/` — Publication figures, conference material, and local videos

## Run Locally

Use a local server (recommended):

```bash
cd awart
python3 -m http.server 8080
