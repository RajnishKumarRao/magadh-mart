# MAGADH MART — Known Limitations & Pending External Dependencies

1. **Supabase Credentials**: Database, Auth (OTP), Storage, and Realtime require `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` in `.env.local`. Until configured, the UI runs in clearly labeled Demo Mode.
2. **Razorpay Credentials**: Live payment processing and webhook verification require `NEXT_PUBLIC_RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET`. Without these, the webhook endpoint returns `503` ("awaiting credentials").
3. **Local `node_modules` on Android/FUSE Filesystem**: `/root/Downloads` is mounted on `/mnt/sdcard/LinuxFiles/Downloads` (which does not support POSIX symlinks for `node_modules/.bin/next`). Running `npm install && npm run build` on a standard Linux filesystem (or deploying to Vercel) resolves this cleanly.
