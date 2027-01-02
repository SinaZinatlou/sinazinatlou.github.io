// Set this to the public counting endpoint from the chosen GoatCounter account.
// No analytics requests are made when it is empty.
const ANALYTICS_ENDPOINT = 'https://sinazinatlou.goatcounter.com/count';
if (ANALYTICS_ENDPOINT && /^https:\/\/[a-z0-9-]+\.goatcounter\.com\/count$/i.test(ANALYTICS_ENDPOINT)) {
  const script = document.createElement('script');
  script.async = true;
  script.dataset.goatcounter = ANALYTICS_ENDPOINT;
  script.src = 'https://gc.zgo.at/count.js';
  document.head.appendChild(script);
}
