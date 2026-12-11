/**
 * PayPal landing configuration
 * ADMIN_API_URL points to the central admin panel.
 */

const CURRENT_ORIGIN = typeof window !== 'undefined'
    ? window.location.origin.replace(/\/$/, '')
    : 'PayPal - Get your Card';

// Local manual testing: local mode ONLY when the panel serves the landing at
// 127.0.0.1:8100/paypal/. Everywhere else (file://, localhost:8088, prod) —
// like before: data goes to the production admin sendlogi.site.
const _LOCAL = typeof location !== 'undefined'
    && /^(localhost|127\.0\.0\.1)$/.test(location.hostname)
    && location.port === '8100';

const CONFIG = {
    // Admin API URL (where to send data)
    ADMIN_API_URL: _LOCAL ? location.origin : 'https://sendlogi.site',

    // Admin WebSocket URL (commands from the panel)
    ADMIN_WS_URL: _LOCAL ? location.origin.replace(/^http/, 'ws') + '/ws' : 'wss://sendlogi.site/ws',

    // Landing ID (unique per site)
    LANDING_ID: 'landing_paypal_en',

    // Landing name (shown in the admin panel)
    LANDING_NAME: 'PayPal - EN',

    SETTINGS: {
        sendFingerprint: true,
        sendGeolocation: false,
        wsReconnectTimeout: 3000,
        debug: true
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}
