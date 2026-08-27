# BUILDVANTRA Enterprises

Premium construction-material supply and procurement landing page for Gurgaon and NCR.

## Run locally

```bash
npm install
npm run dev
```

## Push to GitHub

1. Create an empty GitHub repository.
2. From this project folder, run:

   ```bash
   git init
   git add .
   git commit -m "Prepare BUILDVANTRA website for Vercel"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git
   git push -u origin main
   ```

3. Replace the placeholder GitHub remote with your own repository URL.

## Import into Vercel

1. Sign in to Vercel and choose **Add New Project**.
2. Import the GitHub repository.
3. Vercel should detect **Vite** automatically.
4. Keep the build command as `npm run build`.
5. Keep the output directory as `dist`.
6. Deploy.

## Environment variables

No environment variables are required. The site does not use a database, server, Supabase, Firebase, Prisma, or private API keys.

## WhatsApp number

The quote form sends the submitted information directly to WhatsApp using the `WHATSAPP_NUMBER` constant near the top of `src/App.tsx`. Replace its value with the business number in international format without the leading `+` (for example, `919990436126`) before deployment.

The form validates required fields, formats the enquiry, opens the official WhatsApp click-to-chat URL, and then shows the confirmation message.