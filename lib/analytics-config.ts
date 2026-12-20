export const GA4_MEASUREMENT_ID = "G-3DEZL0WXWD";
export const GOOGLE_ADS_ID = "AW-658923491";
export const MEASUREMENT_VERSION = "2026_12_08";

// Preserve automatic campaign/click-ID attribution and existing integrations.
// Stream-level automatic-event redaction must be configured in GA4 Admin;
// only the dedicated custom events override page/referrer context locally.
export const googleTagBootstrap = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
(function(){if(window.location.hostname!=='anastanveer.com'&&window.location.hostname!=='www.anastanveer.com')return;
var qa=new URL(window.location.href).searchParams.get('utm_source')==='analytics_qa';
try{qa=qa||window.sessionStorage.getItem('anas-analytics-qa')==='1';if(qa)window.sessionStorage.setItem('anas-analytics-qa','1');}catch(e){}
if(qa){window['ga-disable-${GA4_MEASUREMENT_ID}']=true;return;}
gtag('js',new Date());gtag('config','${GA4_MEASUREMENT_ID}');gtag('config','${GOOGLE_ADS_ID}');})();`;
