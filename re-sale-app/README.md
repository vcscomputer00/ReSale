# Re.Sale — Web Application Prototype

Clickable front-end prototype for Re.Sale, Pune's corporate resale brokerage.
Two interfaces on one codebase — a customer-facing marketplace and an employee
staff portal — built to the Re.Sale brand system (Navy `#0D1B2A` + Gold `#C9A84C`
+ Cream `#FAF7F2`, Cormorant Garamond + DM Sans) with Spinny-style UX patterns
for browse, filter, and detail flows.

---

## How to run

No build step. Open `index.html` in any modern browser, or serve the folder with
any static HTTP server:

    cd re-sale-app
    python3 -m http.server 8765
    # then visit http://localhost:8765

All state (properties, leads, shortlist) lives in the browser's `localStorage`,
so the customer and staff interfaces share the same data during a session.

---

## Folder layout

    re-sale-app/
    ├── index.html                 # Customer — landing page with search
    ├── browse.html                # Customer — listings + filter sidebar
    ├── property.html              # Customer — detail + 360° + booking
    ├── shortlist.html             # Customer — saved properties + compare
    │
    ├── admin.html                 # Staff — operations dashboard
    ├── admin-properties.html      # Staff — properties table (edit / sold / delete)
    ├── admin-add-property.html    # Staff — add / edit property form
    ├── admin-leads.html           # Staff — pipeline + leads CRM
    │
    ├── css/
    │   ├── styles.css             # Shared design tokens + customer styles
    │   └── admin.css              # Staff portal layout
    └── js/
        ├── data.js                # Seed data + localStorage accessors
        ├── app.js                 # Shared UI helpers, card renderer, nav, toast
        └── admin.js               # Staff sidebar + topbar shell

---

## Feature coverage

### Customer-facing site

- **Landing (`index.html`)** — hero with prominent Spinny-style search bar
  (Location / BHK / Budget), 90-day guarantee banner, 6 featured listings
  (A/A+ rated), 6-pillar "Why Re.Sale" grid, 8-step process, lead-capture
  form that writes into the leads database.
- **Browse (`browse.html`)** — left filter sidebar with BHK chips, budget
  range inputs, locality multi-select, property type, furnishing, rating
  tier, and a "360° view available" toggle. Active-filter chips, URL
  deep-linking (`?loc=`, `?bhk=`, `?budget=`), and 5 sort options.
- **Property detail (`property.html`)** — hero with address and tags, photo
  gallery with thumbnail strip, embedded Pannellum 360° viewer, overview
  with key specs, full detail grid (carpet/built-up area, floor, facing,
  furnishing, RERA), amenities grid, sticky right rail with price card,
  assigned executive card, and a Legal & Loan trust block. "Schedule Site
  Visit" modal captures date / time / notes and writes a lead. Similar
  properties strip at the bottom.
- **Shortlist (`shortlist.html`)** — grid view + side-by-side compare table
  of every saved property with 14 comparable rows. Persists in
  `localStorage`, so shortlist survives page navigation and reloads.

### Staff / Employee portal

- **Dashboard (`admin.html`)** — KPI row (active listings, weekly leads,
  upcoming site visits, 90-day deadline alerts), recent leads table,
  exclusivity-deadline list (color-coded by urgency), upcoming site visits,
  and executive workload breakdown.
- **Properties (`admin-properties.html`)** — searchable, filter-by-status/
  rating/executive table with inline actions (View, Edit, Mark Sold,
  Delete) and days-until-deadline badges.
- **Add / Edit Property (`admin-add-property.html`)** — 7-section form
  covering every field an inspector captures:
  1. Basic (project name, type, BHK, year, carpet/built-up, bathrooms,
     balconies, facing, floor, description)
  2. Location (locality, city, full address, lat/lng)
  3. Owner (name, phone, email, ID ref, exclusivity window — end date
     auto-calculates 90 days from listing)
  4. Pricing (asking price, auto-calculated ₹/sq.ft., maintenance,
     negotiability, loan eligibility)
  5. Media (photo dropzone, 360° panorama URL, 16-amenity multiselect)
  6. Legal (RERA, plot number, title clear, OC received, mortgage-free)
  7. Listing (internal rating A+/A/B+/C, availability, status, badge,
     assigned executive)
- **Leads & Visits (`admin-leads.html`)** — 6-stage pipeline view (New →
  Contacted → Visit Scheduled → Visited → Negotiating → Closed),
  filterable leads table with inline status change, and CSV export.

### Shared behaviour

- **Spinny-style card grid** — consistent listing card across home, browse,
  shortlist, and "similar" rails, with badge, rating pill, 360° tag, heart
  shortlist toggle, specs row, price, and executive mini-card.
- **Brand system** — tokens in `css/styles.css` and serif/sans pairing
  carried from the original Re.Sale landing page.
- **No framework** — plain HTML/CSS/vanilla JS. No build step, no bundler.

---

## Mock data

Nine seed properties are loaded into `localStorage` on first visit
(`resale.properties`), plus 5 seed leads (`resale.leads`) and 6 sales
executives. The customer shortlist lives under `resale.shortlist`.

To reseed, open the browser devtools console and run:

    localStorage.clear(); location.reload();

---

## Migrating to React + Node + MongoDB (Phase 2)

The prototype maps 1:1 to a production stack with minimal rework:

| Prototype (this repo)      | Production target                           |
| -------------------------- | ------------------------------------------- |
| `js/data.js` (localStorage) | `/api/properties`, `/api/leads`, `/api/executives` (Express + MongoDB) |
| `getProperties()`           | `fetch('/api/properties')`                  |
| `saveProperties()`          | `POST /api/properties`, `PUT /api/properties/:id` |
| `addLead()`                 | `POST /api/leads`                           |
| Each HTML page              | A React route (React Router)                |
| `renderPropertyCard()`      | `<PropertyCard>` component                  |
| `admin.css` sidebar shell   | `<AdminLayout>` with `<Outlet/>`            |
| Pannellum 360° viewer       | Same library — `pannellum-react`            |
| Photo upload (mock)         | S3 / Cloudinary + multer                    |

Recommended next steps:

1. Replace `localStorage` with a thin REST client; the accessor functions
   in `data.js` (`getProperties`, `saveProperties`, etc.) are already the
   natural API surface.
2. Lift each HTML page into a React route using the same CSS variables.
3. Add JWT auth for the staff portal (the current demo shows a mock "Vikas
   J., Operations Head" user in the sidebar).
4. Wire the photo dropzone to a real uploader.
5. Add server-side validation for the 7-section property form using the
   same field names already defined.

---

## Known limitations

- All data is in-browser only. Clearing site data wipes the session.
- 360° panoramas use sample Pannellum equirectangular images, not real
  Re.Sale photography. Replace `panoramaUrl` per property when ready.
- Listing photos are solid navy placeholders keyed to `heroColor` —
  swap in real images via the Photo dropzone once production hosting
  is set up.
- Customer auth (login / signup) is not included in Phase 1 scope —
  bookings and shortlists are anonymous / local.

---

## Credits

Design system: based on the `resale-landing.html` reference supplied
with the business plan.
UX patterns: inspired by Spinny's browse and detail flows.
Built to the spec in the Re.Sale Business Plan (Chapters 1–2).
