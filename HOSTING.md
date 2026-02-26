# How to Host Your Portfolio on Netlify

Since your website is built with static files (HTML, CSS, and JS), hosting it on Netlify is incredibly easy and free!

### Option 1: Netlify Drop (Easiest & Fastest)
1.  Open your browser and go to **[Netlify Drop](https://app.netlify.com/drop)**.
2.  Open your File Explorer and navigate to the folder where your portfolio is:
    `c:\Users\LENOVO\Music\OneDrive\Pictures\Ansu Portfolio`
3.  **Drag and Drop** the entire `Ansu Portfolio` folder into the gray box on the Netlify Drop page.
4.  Netlify will upload your files and give you a live URL (e.g., `https://random-name.netlify.app`) immediately!
5.  (Optional) You can sign up/login to change the site name or connect a custom domain.

### Option 2: Using Netlify CLI
If you want to deploy from your terminal:
1.  Open your terminal in this folder.
2.  Install Netlify CLI: `npm install netlify-cli -g`
3.  Login: `netlify login`
4.  Deploy: `netlify deploy --prod`

### Why Netlify?
- **Automatic HTTPS**: Your site will be secure (https://).
- **Fast Global CDN**: Your portfolio will load fast anywhere in the world.
- **Easy Updates**: Just drag and drop again to update.

---
### How to Receive Email Notifications
Based on your dashboard (from the sidebar on the left):
1.  Click on **Forms** in the left sidebar.
2.  Click the **Enable form detection** button (the big green button you see now).
3.  Deploy your site again (Drag and Drop the folder into Netlify Drop one more time) so Netlify can find the form.
4.  Once the form appears, scroll down to **Form notifications**.
5.  Click **Add notification** -> **Email notification**.
6.  Enter your email address: **ansumaria98@gmail.com**
7.  Click **Save**.

*Alternatively:* Click on **Emails and webhooks** under the **Notifications** category in the left sidebar and add the notification there.

*Created for Ansu Maria Benny — Full-Stack Web Developer*
