const path = require('path');

module.exports = function override(config) {
    const fallback = config.resolve.fallback || {};
    Object.assign(fallback, {
        "crypto": require.resolve("crypto-browserify"),
        "stream": require.resolve("stream-browserify"),
        "assert": require.resolve("assert"),
        "http": require.resolve("stream-http"),
        "https": require.resolve("https-browserify"),
        "os": require.resolve("os-browserify"),
        "url": require.resolve("url")
    })
    config.resolve.fallback = fallback;

    // Disable cache to avoid path issues with special characters
    config.cache = false;
    
    // Use relative path for output
    config.output.path = path.join(process.cwd(), 'build');

    // Fix module rules includes
    if (config.module && config.module.rules) {
        config.module.rules.forEach(rule => {
            if (rule.oneOf) {
                rule.oneOf.forEach(oneOfRule => {
                    if (oneOfRule.include && typeof oneOfRule.include === 'string') {
                        oneOfRule.include = path.join(process.cwd(), 'src');
                    }
                });
            }
        });
    }

    return config;
}