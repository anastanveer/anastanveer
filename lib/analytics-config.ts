export const GA4_MEASUREMENT_ID = "G-3DEZL0WXWD";
export const GOOGLE_ADS_ID = "AW-658923491";
export const MEASUREMENT_VERSION = "2026_12_08";

// These values are server-owned constants. Do not interpolate visitor input into
// this script. Query strings/fragments and referring URL paths are not analytics
// dimensions: either can contain enquiry details or email addresses.
export const googleTagBootstrap = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}
(function(){if(window.location.hostname!=='anastanveer.com'&&window.location.hostname!=='www.anastanveer.com')return;var p='https://anastanveer.com/';var r='';try{var c=document.querySelector('link[rel="canonical"]');if(c){var u=new URL(c.href);if(u.hostname==='anastanveer.com'){p=u.origin+u.pathname}}if(document.referrer){r=new URL(document.referrer).origin+'/';}}catch(e){}
gtag('js',new Date());gtag('config','${GA4_MEASUREMENT_ID}',{page_location:p,page_referrer:r});gtag('config','${GOOGLE_ADS_ID}');})();`;
