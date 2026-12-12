# Oracle Cloud Always Free deployment (static site)

This is the prepared deployment path for the hand-authored static website. It does not require Cloudflare, Lovable, Netlify, or a paid hosting plan.

## Free capacity and important caveats

Oracle's current Always Free allowance includes:
- Up to 2 Ampere A1 OCPUs and 12 GB RAM in total.
- 200 GB combined boot/block-volume storage in the home region.
- 10 TB/month outbound data transfer.

Oracle may reclaim an Always Free VM if, over a 7-day period, CPU utilization at the 95th percentile is below 20%, network utilization is below 20%, and (for A1) memory utilization is below 20%. This makes it a generous but not guaranteed-permanence host for a quiet website. Keep a second copy of the site in GitHub and maintain a backup.

Official references:
- https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm
- https://www.oracle.com/cloud/free/
- https://docs.oracle.com/en-us/iaas/Content/GSG/Tasks/signingup_topic-Sign_Up_for_Free_Oracle_Cloud_Promotion.htm

Oracle signup usually requires phone and payment-card verification. The verification hold is temporary; Oracle says the card is not charged unless the account is upgraded. Do not upgrade the account and do not create resources without the Always Free eligible label.

## What this deploys

The public application is built with `bun run build` using Vite + TanStack Start static prerendering. Then `bun run build:static` combines `dist/client/` with the retained hand-authored `.html` service pages and their assets into `dist/site/`. No Node application server is needed at runtime.

## Create the VM

1. Create an Oracle Cloud Free Tier account and choose the home region carefully. Always Free compute and block storage must be provisioned in that region.
2. In Compute, create an Ubuntu VM with the `Always Free Eligible` label. Prefer Ampere A1 with up to 2 OCPUs and 12 GB RAM if capacity is available.
3. Keep total boot + block volume storage at or below 200 GB. Start with the default boot volume; do not select paid shapes, paid images, or paid add-ons.
4. Configure a public subnet and allow inbound TCP ports 22, 80, and 443 in both the network security list/security group and the VM firewall.
5. Keep the private SSH key private. Never put it in this repository.

## Prepare the server (Ubuntu)

Install Caddy and create the deployment directory. Create a dedicated deploy user if one does not already exist.

```bash
sudo apt update
sudo apt install -y caddy rsync
sudo useradd --create-home --shell /bin/bash deploy || true
sudo usermod -aG caddy deploy
sudo mkdir -p /var/www/many-paths-one-help
sudo chown -R deploy:caddy /var/www/many-paths-one-help
sudo chmod 2775 /var/www/many-paths-one-help
```

Copy `deploy/oracle/Caddyfile` to `/etc/caddy/Caddyfile`, then validate and reload:

```bash
sudo caddy validate --config /etc/caddy/Caddyfile
sudo systemctl reload caddy
```

The supplied Caddyfile initially serves HTTP on port 80. Once a real domain is selected and its DNS A record points to the VM's public IP, replace `:80` with that exact domain in the Caddyfile. Caddy will then request and renew HTTPS certificates automatically.

## Enable GitHub Actions deployment

Add these repository Actions secrets (Settings → Secrets and variables → Actions):

- `ORACLE_HOST`: VM public IP or hostname.
- `ORACLE_USER`: the dedicated SSH deploy username.
- `ORACLE_SSH_KEY`: the private SSH key for that user.
- `ORACLE_KNOWN_HOSTS`: the verified SSH host-key line for the VM.

Then run the workflow named **Deploy to Oracle Always Free** manually from the Actions tab. It runs tests, builds and prerenders the application, packages `dist/site/`, and synchronizes only that directory to `/var/www/many-paths-one-help`.

No automatic deployment is enabled until those secrets exist and the workflow is manually run.

## Cost guardrails

- Never upgrade the tenancy to Pay As You Go for this project.
- Never provision a resource without the Always Free eligible label.
- Keep an eye on Cost Analysis and Limits, Quotas and Usage.
- If the account cannot be verified without a payment card, stop; do not use a paid workaround.
