# Voice-to-Post Agent

Turns voice notes and transcripts into approved LinkedIn, X and Threads packs in your voice.

🚀 **Live Interactive Demo:** [Launch App](https://voicetopost.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

- Proposed repo: `roneemedhi/voicetopost-agent` (not created yet)
- Buyer: Founders, coaches and podcasters
- Pricing: ₹14,999 / $299 pilot month, 12 posts
- Kill criteria: Kill if approval rate is under 50% after 2 weeks of voice tuning.
- Status: local simulated demo, enquiry-only, no payments, no live messaging, no hardcoded password. Enquiries save to browser localStorage only; admin inbox exports JSON.

## Run locally
`npm run serve` then open http://localhost:8804

## Test
`npm test`

## Publish (only after Ronee approval)
Create public repo `roneemedhi/voicetopost-agent`, push this folder, deploy Cloudflare Workers static assets with the included `wrangler.jsonc` (custom domain `voicetopost.productbyronee.me`), verify title, footer, demo and `/health.json` in a fresh tab.

© Ronee Medhi · [productbyronee.me](https://productbyronee.me) · [LinkedIn](https://www.linkedin.com/in/roneemedhi)
