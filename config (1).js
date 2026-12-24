// ===== YOUR SETTINGS =====
// 1) Firebase
export const CFG = {
  apiKey: "AIzaSyAGqdKO-iuB0_mfC0viZ4x1OJElrSSBOR0",
  authDomain: "mikaaeel-arnold-site.firebaseapp.com",
  projectId: "mikaaeel-arnold-site",
  storageBucket: "mikaaeel-arnold-site.firebasestorage.app",
  messagingSenderId: "4355199300",
  appId: "1:4355199300:web:ddb5c0a075dda357c58711"
};
// 2) Your website address (with the slash at the end)
export const SITE = "https://mikaaeelarnold1-dev.github.io/mikaaeelarnold/";
// 3) The only Google account allowed into the admin page
export const ADMIN_EMAIL = "mikaaeelarnold1@gmail.com";
// 4) From EmailJS: Public Key, Service ID, Template ID 
export const EJS = { key: "O5EgDdhPkpaAi2pKJ", service: "service_oy0y9rj", template: "template_p791kqe" };
// 5) Release date of "Echoes Between Raging Rapids" as YYYY-MM-DD (leave empty until you know it) to show a countdown
export const RELEASES = { "Echoes Between Raging Rapids": "" };
// 6) VIP membership ($5 per month). pay = your recurring payment link (e.g. a Payhip membership or PayPal subscription link). manage = optional link where members can manage or cancel their payment.
export const VIP = { pay: "", manage: "" };
// 7) CHECKOUT SHOP. Set the prices here. price: null means "not set yet" and that item cannot be bought until you set it.
//    PayPal: paste ONLY your Client ID in paypalClientId (developer.paypal.com > Apps & Credentials > Live). NEVER put the Client Secret here or anywhere on the website.
//    Any item can also have its own PayPal "hosted button" (see vip-monthly): hosted: { clientId, buttonId }.
//    For VIP add paypalVipPlanId (a $5/month subscription plan created in PayPal).
export const SHOP = {
  currency: "USD",
  paypalClientId: "",
  paypalVipPlanId: "",
  items: {
    "lamented-roses": { title: "Lamented Roses beneath the Eye of a Crimson Moon (ebook)", price: null, kind: "book" },
    "echoes-preorder": { title: "Echoes Between Raging Rapids (pre-order)", price: null, kind: "preorder" },
    "bundle": { title: "Poems & Wallpaper Bundle", price: 2.49, kind: "bundle" },
    "vip-monthly": { title: "VIP membership (per month)", price: 5, kind: "subscription",
      hosted: { clientId: "BAAxS_dFdPBTDhyKZ-bRWmGWuBA0wEeWq6f7XFfSg9r8aqx37wkCliTKR0NEhOuIw6keRLJPiyFAvEHHcM", buttonId: "C6WHVDJDT2T8U" } }
  }
};
