# KULLA Marketplace - Deployment Checklist

## Pre-Deployment Checklist

### Code Preparation
- [ ] WhatsApp number updated in `/lib/whatsapp.ts`
- [ ] Product images uploaded (use actual images, not placeholders)
- [ ] All product prices verified
- [ ] Contact info in footer updated
- [ ] Footer social links updated (if any)
- [ ] No console errors in `npm run dev`
- [ ] All pages tested locally

### Content Review
- [ ] Brand name "KULLA" finalized
- [ ] Product list complete & accurate
- [ ] Product categories correct
- [ ] Prices in IDR (Indonesian Rupiah)
- [ ] No spelling mistakes
- [ ] Contact info verified

### Testing Checklist
- [ ] Homepage loads correctly
- [ ] Product grid displays properly
- [ ] Product detail pages work
- [ ] Add to cart functionality works
- [ ] Cart page loads
- [ ] Remove item works
- [ ] Update quantity works
- [ ] Cart clears
- [ ] WhatsApp checkout opens link
- [ ] WhatsApp message formats correctly
- [ ] Responsive on mobile (320px+)
- [ ] Responsive on tablet (768px+)
- [ ] Responsive on desktop (1024px+)
- [ ] All links work
- [ ] Images load
- [ ] No broken images

---

## Deployment to Vercel (Step-by-Step)

### Option A: Vercel CLI (Recommended)

#### Step 1: Install Vercel CLI
```bash
npm install -g vercel
```

#### Step 2: Authenticate
```bash
vercel login
```
- Opens browser for authentication
- Follow prompts

#### Step 3: Deploy
```bash
vercel
```
- Answer prompts:
  - `Set up and deploy? [Y/n]` → Y
  - `Which scope?` → Select your account
  - `Found project.json. Link to existing project? [y/N]` → N (first time)
  - `What's your project name?` → `kulla-marketplace`
  - `In which directory is your code?` → `.` (current)
  - `Want to modify these settings? [y/N]` → N

#### Step 4: Verify Deployment
```bash
vercel --prod
```

### Option B: GitHub + Vercel Dashboard

#### Step 1: Push to GitHub
```bash
git init
git add .
git commit -m "Initial KULLA marketplace commit"
git branch -M main
git remote add origin https://github.com/USERNAME/kulla-marketplace.git
git push -u origin main
```

#### Step 2: Import to Vercel
1. Go to [vercel.com](https://vercel.com)
2. Click "New Project"
3. Click "Import Git Repository"
4. Paste GitHub URL
5. Select "Next.js" as Framework
6. Click "Deploy"

#### Step 3: Verify
- Wait for deployment complete
- Click "Visit" to see live site

---

## Post-Deployment Steps

### Immediate (Right After Deploy)

- [ ] Test homepage loads
- [ ] Test product pages
- [ ] Test cart functionality
- [ ] Test WhatsApp checkout
- [ ] Check all images load
- [ ] Test on mobile device
- [ ] Test on different browsers

### Configuration

- [ ] Setup custom domain (if needed)
  ```bash
  vercel domains add yourdomain.com
  ```
- [ ] Enable HTTPS (automatic on Vercel)
- [ ] Configure analytics (optional)

### Monitoring

- [ ] Monitor WhatsApp messages
- [ ] Check for errors in console
- [ ] Monitor site performance (Vercel dashboard)
- [ ] Backup orders daily

---

## Custom Domain Setup (Optional)

### If Using Custom Domain

#### A. Register Domain
- Go to domain registrar (Namecheap, GoDaddy, etc.)
- Register your domain

#### B. Point to Vercel
1. Login to Vercel dashboard
2. Select project
3. Go to "Settings" → "Domains"
4. Add custom domain
5. Follow Vercel's DNS instructions
6. Update nameservers at registrar

#### C. Verify
```bash
vercel domains verify yourdomain.com
```

---

## Environment Variables (If Future)

Currently not needed, but if adding integrations:

1. Go to Vercel Dashboard
2. Select project
3. Settings → Environment Variables
4. Add variables:
   ```
   WHATSAPP_NUMBER = 62...
   STRIPE_KEY = sk_...
   ```
5. Click "Save"
6. Redeploy

---

## Troubleshooting Deployment

### Issue: Build Fails
```bash
# Check locally first
npm run build

# If error, check:
# 1. TypeScript errors
npm run type-check

# 2. Lint errors
npm run lint

# 3. Clear cache and rebuild
rm -rf .next
npm run build
```

### Issue: WhatsApp Not Working
- Verify WhatsApp number format (no + sign)
- Check format: `62812345678`
- Test on mobile device with WhatsApp

### Issue: Images Not Loading
- Check image URLs are valid
- Verify image URLs are HTTPS (not HTTP)
- Test image URL in browser

### Issue: Slow Performance
- Optimize images (compress)
- Check Vercel Analytics
- Enable caching headers

### Issue: Site Not Accessible
- Check domain DNS propagation (can take 24-48 hours)
- Verify SSL certificate (automatic on Vercel)
- Check if domain points to Vercel nameservers

---

## Monitoring & Maintenance

### Daily
- [ ] Check WhatsApp messages
- [ ] Respond to customer inquiries
- [ ] Update order status

### Weekly
- [ ] Review orders
- [ ] Update inventory if needed
- [ ] Check site performance
- [ ] Monitor for errors

### Monthly
- [ ] Analyze sales data
- [ ] Review customer feedback
- [ ] Update product list if needed
- [ ] Check for security updates

---

## Performance Optimization

### After Launch

#### Image Optimization
1. Compress all product images
2. Use WebP format
3. Set proper dimensions

#### Code Optimization
Already done:
- ✅ CSS minification
- ✅ Image lazy loading
- ✅ Static generation

#### Monitor Metrics
Check in Vercel Dashboard:
- Page load time
- Core Web Vitals
- Error rate

---

## Security Checklist

- [ ] HTTPS enabled (automatic)
- [ ] No sensitive data in code
- [ ] No exposed API keys
- [ ] WhatsApp number format correct
- [ ] Form validation working
- [ ] No SQL injection possible (no DB yet)

---

## Backup & Recovery

### Before Launch
- [ ] Backup code to GitHub
- [ ] Save product data locally
- [ ] Document WhatsApp number

### Regular Backups
```bash
# Backup your code
git push origin main

# Export products list
# (manual export from lib/products.ts)
```

---

## Rollback Plan

If something goes wrong:

### Option 1: Rollback Deployment
```bash
vercel rollback
```

### Option 2: Redeploy Previous Version
```bash
git revert <commit-hash>
git push origin main
# Vercel auto-redeploys
```

---

## DNS Configuration (For Custom Domain)

If using custom domain with Vercel:

| Type | Name | Value | TTL |
|------|------|-------|-----|
| A | @ | 76.76.19.132 | 3600 |
| CNAME | www | cname.vercel-dns.com | 3600 |

*Get exact values from Vercel dashboard*

---

## Vercel Dashboard Navigation

```
Dashboard
├── Projects
│   └── kulla-marketplace
│       ├── Deployments (Monitor builds)
│       ├── Settings
│       │   ├── Environment Variables
│       │   ├── Domains
│       │   ├── Functions
│       │   └── Git
│       ├── Analytics (Performance)
│       ├── Monitoring (Logs & Errors)
│       └── Integrations
```

---

## Communication After Launch

### Setup Customer Contact
- [ ] WhatsApp Business (optional)
- [ ] Email autoresponder
- [ ] Order confirmation message

### Tell Your Customers
- [ ] Share website link
- [ ] Post on social media
- [ ] Tell friends & family
- [ ] Add to business cards/flyers

---

## First Order Checklist

When you get your first order:

1. [ ] Check WhatsApp message
2. [ ] Confirm with customer
3. [ ] Take payment (negotiate via WhatsApp)
4. [ ] Pack order carefully
5. [ ] Send tracking info
6. [ ] Follow up after delivery
7. [ ] Request review

---

## Scaling (If Successful)

When you get more orders, consider:

- [ ] Add payment integration (Stripe)
- [ ] Setup real database (Supabase)
- [ ] Add order management system
- [ ] Implement inventory tracking
- [ ] Add automated email confirmations
- [ ] Setup shipping integration
- [ ] Add customer reviews
- [ ] Expand product catalog

---

## Support & Contact

**Before Launch:**
- Test everything locally first
- Check all documentation
- Verify WhatsApp number

**After Launch:**
- Monitor WhatsApp closely
- Reply to customers quickly
- Update product info as needed
- Keep site up-to-date

---

## Final Verification

Before marking as "Live":

```bash
# Last tests
npm run build      # ✅ Should succeed
npm run type-check # ✅ No errors
npm run lint       # ✅ No major issues

# Check Vercel deployment
vercel --prod      # ✅ Should show URL

# Test live site
# Visit: https://kulla-marketplace.vercel.app (or your domain)
# ✅ All features working
```

---

**DEPLOYMENT COMPLETE! 🎉**

Your KULLA marketplace is now live and ready to receive orders!

---

*Last Updated: 2026-05-02*
*For issues: Check documentation or run `npm run dev` to test locally first*
