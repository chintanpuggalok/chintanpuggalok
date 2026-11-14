---
layout: ../../layouts/ArticleMarkdownLayout.astro
title: "Building a Passport Photo Tool That Keeps Photos on Your Device"
description: "How a privacy-first Indian passport photo maker processes images in your browser and creates printable A4 PDF and JPEG sheets."
category: "Architecture / Privacy"
readingTime: "4 min read"
publishedTime: "2026-11-14"
modifiedTime: "2026-11-14"
image: "/profile.webp"
---

A passport photo is a small file with a lot of personal information in it. When I built [Passport Photo Sheet India](https://github.com/chintanpuggalok/passport-photos), I wanted to make the useful path—choose a portrait, prepare it, and print a sheet—work without sending that portrait to my server.

## Does this passport photo maker upload photos?

No. Photo preparation, cropping, and PDF or JPEG generation happen in the browser; the application does not upload portraits or finished sheets. A draft may be saved locally until cleared. A separate Worker handles optional support payments.

[Open the free Indian passport photo maker](https://passport.chintanpuggalok.com/) · [Explore the source code](https://github.com/chintanpuggalok/passport-photos)

## Put the photo pipeline in the browser

```text
Portrait → browser decoding and preparation → crop and sheet layout → PDF / JPEG
                         ↑
                 on-device vision models

Optional contribution → Worker → payment provider
```

The browser decodes the image, prepares the background, helps with framing, and generates the output. MediaPipe models run on the device. The heavier vision assets begin loading when someone engages with the upload flow, rather than on an untouched page.

A browser-local draft lets someone return to an edit, and a clear control removes saved photos from that browser. This makes the privacy story more nuanced than “nothing is stored”: the image does not go to the application's server, but a local copy can remain on a shared device until cleared. If a person chooses to share a PDF with a printing service, that service becomes part of their workflow.

The separate Worker handles optional payment endpoints. It is not the image-processing backend. Keeping the payment path distinct helps preserve the core boundary: editing and exporting a photo do not require a server-side photo API.

## Design for the print, not just the preview

A photo that looks correct on screen can still come out at the wrong size. The project therefore treats physical dimensions and sheet layout as part of the product, not as a cosmetic export step. The default is a 35 × 45 mm photo on A4; actual application requirements can differ, so the tool does not claim official acceptance.

PDF, print, and JPEG output use shared sheet geometry. The user still needs to print at actual size and check the relevant authority's instructions. A correct digital layout cannot override a printer driver's scaling settings.

## Work with imperfect devices

The convenient architectural choice—processing locally—also puts memory pressure and browser differences on the user's device. The app bounds input sizes, supports local HEIC conversion, and has a compatibility path when the preferred worker-based processing route is unavailable. Automatic framing remains adjustable: a model's guess should be a starting point, not an irreversible decision.

The tests reflect the entire task: layout calculations, image formats, orientation, export, and browser flows. Browser emulation is useful evidence, but it does not prove the behavior of every physical phone, printer, or portrait.

## What I took from it

Privacy is strongest when it shapes the architecture from the beginning. Here that meant moving image work to the browser, keeping payments separate, and being explicit about local persistence. The cost is more work on compatibility and memory; the benefit is that a useful photo tool does not need to collect the photo.

## Explore the project

- [Use the free passport photo maker](https://passport.chintanpuggalok.com/) to prepare and print a sheet.
- [Read the detailed build journey](/writing/building-a-private-indian-passport-photo-tool/) for sizing, printing, testing, and limitations.
- [Browse the repository and technical design](https://github.com/chintanpuggalok/passport-photos).

This article reflects the repository inspected on November 14, 2026.
