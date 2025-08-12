# Climate Accountability Index — Website Starter

This is a deployable starter of the website described in your blueprint. It includes a public site, a nomination form with validation, a basic right of reply timer, simple search, and stub emails written to /tmp/emails.

## One hour deploy on Vercel

1. Create a new Vercel project and import this repository.
2. Add environment variables from .env.example. You can leave email variables as defaults for the demo.
3. Deploy. Open the site and test the nomination form.

## How the starter stores data

For the first deploy, data is stored in JSON files in the `data` folder on the server. This keeps setup simple. When you are ready for production, switch to a managed database such as Supabase or Neon and a real email provider such as Postmark. I can generate that version for you.

## What is implemented

- Home page with latest entries and a search bar
- Search page with simple text matching
- Entry page that shows the right of reply invitation and due date
- Nomination form that validates required fields and writes a new entry
- API route that simulates sending two emails
- Basic CSS with a clean, neutral style

## Upgrade path

- Replace the file store with a Postgres database and object storage for evidence
- Add authentication for nominators and an admin dashboard for review
- Add OpenSearch or Algolia for fast, faceted search
- Add verified email delivery and a bounce handler
- Add the subject portal and the full dispute workflow

Generated on 2025-08-12.
