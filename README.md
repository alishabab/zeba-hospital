# Zeba Saifi Hospital

A responsive, mobile-first hospital website built with **Next.js 16.5.0, TypeScript, React 19 and Tailwind CSS 4**. All hospital content comes from `src/data/hospital.json`. Every route is generated as static HTML; no server, database or API is needed.

## Development

Requires Node.js 20.9+ (Node 22 recommended).

```sh
npm install
npm run dev
```

## Verify and build

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

The production build is exported to `out/`. The preview command serves that directory locally.

## Routes

| Page                     | Route                    |
| ------------------------ | ------------------------ |
| Home                     | `/`                      |
| Gallery                  | `/gallery/`              |
| Departments              | `/departments/`          |
| Imaging                  | `/departments/imaging/`  |
| Pharmacy                 | `/departments/pharmacy/` |
| Find a doctor            | `/doctors/`              |
| About, NOCs and licences | `/about/`                |
| Appointment request      | `/appointment/`          |

Department routes are generated from the JSON using `generateStaticParams`. Add another department to the JSON and rebuild to create its route. Doctor search and specialty/language filters run in the browser. The gallery supports category and media filters, keyboard-accessible image dialogs and video playback.

## Editing content

Edit `src/data/hospital.json` and rebuild:

- `hospital`: name, description, contact details, address, hours and optional external `bookingUrl`.
- `hospital.logo`: logo image path (currently `/logo.png`, copied from the supplied logo). The header, footer and browser icon use it, including on GitHub Pages subpaths.
- `navigation`: menu labels and routes.
- `departments`: descriptions, services, visit notes and department-specific documents.
- `doctors`: doctor details, individual image URLs, languages, specialty, consultation days and times. `featured` chooses home-page profiles, and `sample` controls the sample label.
- `gallery`: individual media URLs, thumbnails, captions, categories and media types. `featured` chooses home-page images.
- `media`: the sample image and video URLs supplied for this project.
- `documents`: hospital registration, NOCs and licences.
- `values` and `faqs`: informational content.
- `content`: page headings, descriptions and section copy.

Doctor names, qualifications and schedules are explicitly labelled as sample profiles. Replace the entries with verified hospital data before publishing. Set each doctor's or gallery item's `sample` to `false` when real content is ready; `media.sample` controls shared image labels. Update or empty `hospital.sampleNotice` after replacing all sample data. No fabricated contact details or certifications are displayed.

### Adding documents

Place approved PDFs in `public/documents/`, then set the corresponding document's `url` to `/documents/your-file.pdf` and `status` to an appropriate description. Files are copied into the export, and document links automatically respect the GitHub Pages base path. External HTTPS document URLs also work. A `null` URL displays “Awaiting hospital document” without a broken download link.

### Color theme

The header's appearance button offers **Light**, **Dark** and **System**. First visits follow the operating system's color scheme. An explicit choice is remembered in local storage across page navigation and later visits; choosing System resumes following system changes. The theme is applied before hydration to avoid a flash of the wrong palette. This runs entirely in the browser and works with the static export.

### Appointment requests

The form validates details and prepares a request that visitors can review and copy. Personal details remain in memory in the browser tab; the website does not transmit or persist them. It explicitly states that no appointment has been booked or sent. Set `hospital.email` to enable an email link, `hospital.phone` to enable click-to-call, or `hospital.bookingUrl` to link to an actual external booking system. An email link opens the visitor’s mail app; delivery and appointment confirmation happen outside this static website.

### Sample media

The supplied image URL is used throughout the preview. The video is used in the gallery video dialog, with controls and a loading-error message. These external providers may restrict access or expire URLs. Replace them with your own stable media before launch. For local media paths, use `/your-file.jpg` and `assetPath` when rendering, to account for a project base path.

## GitHub Pages

The included `.github/workflows/deploy.yml` builds and deploys pushes to `main`. In the repository, choose **Settings → Pages → Source → GitHub Actions**. The workflow detects the Pages base path automatically, including repository subpaths and custom-domain/root deployments. If your default branch differs, update the workflow branch.

For a manual project-site build:

```sh
NEXT_PUBLIC_BASE_PATH=/your-repository npm run build
```

Use an empty base path for a root site or custom domain. Deploy the contents of `out/` to your static host. `trailingSlash: true` creates a directory and `index.html` for every route so direct page visits work on GitHub Pages. `public/.nojekyll` ensures that Next.js assets are served when publishing from a branch.

The production build uses Next.js's supported Webpack compiler so it also works in environments that restrict the local worker ports used by Turbopack.
