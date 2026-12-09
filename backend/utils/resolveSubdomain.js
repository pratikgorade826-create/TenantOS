const resolveSubdomain = (hostname) => {
    if (!hostname || typeof hostname !== 'string') return null;

    // Strip port if present (e.g., company-a.localhost:5000 -> company-a.localhost)
    const cleanHost = hostname.split(':')[0].trim().toLowerCase();
    const parts = cleanHost.split('.');

    // Ignore bare root domains (localhost, lvh.me) and www
    if (parts.length < 2) return null;
    if (parts.length === 2 && parts[1] !== 'localhost') return null;
    if (parts[0] === 'www' || parts[0] === 'localhost') return null;

    return parts[0];
};

module.exports = resolveSubdomain;
