const assert = require('node:assert/strict');
const test = require('node:test');
const { createHandler, handler } = require('../functions/admin-fallback');

function createFakeFirebaseAdmin(options) {
    const attempts = new Map();
    const issuedTokens = [];
    const app = {
        database: function() {
            return {
                ref: function(path) {
                    if (path.startsWith('serverAuth/adminFallbackAttempts/')) {
                        const key = path.split('/').pop();
                        return {
                            transaction: async function(update) {
                                const current = attempts.get(key) || null;
                                const next = update(current);
                                if (next === undefined) {
                                    return { committed: false, snapshot: { val: () => current } };
                                }
                                attempts.set(key, next);
                                return { committed: true, snapshot: { val: () => next } };
                            },
                            remove: async function() {
                                attempts.delete(key);
                            }
                        };
                    }
                    if (path.startsWith('adminUids/')) {
                        return { once: async () => ({ val: () => options.isAdmin !== false }) };
                    }
                    throw new Error('Unexpected database path');
                }
            };
        },
        auth: function() {
            return {
                getUser: async () => ({ emailVerified: options.emailVerified !== false }),
                createCustomToken: async (uid) => {
                    const token = `test-token-${uid}`;
                    issuedTokens.push(token);
                    return token;
                }
            };
        }
    };

    return {
        sdk: {
            apps: [],
            app: () => app,
            credential: { cert: () => ({}) },
            initializeApp: () => app
        },
        issuedTokens
    };
}

function postRequest(code, ip) {
    return {
        httpMethod: 'POST',
        headers: {
            host: 'tuna222.netlify.app',
            origin: 'https://tuna222.netlify.app',
            'x-nf-client-connection-ip': ip
        },
        body: JSON.stringify({ code })
    };
}

test('rejects invalid requests before attempting Firebase authentication', async () => {
    const envKeys = [
        'ADMIN_FALLBACK_CODE',
        'ADMIN_FALLBACK_UID',
        'FIREBASE_SERVICE_ACCOUNT_JSON'
    ];
    const originalEnv = {};
    envKeys.forEach((key) => {
        originalEnv[key] = process.env[key];
        delete process.env[key];
    });

    try {
        const headers = {
            host: 'tuna222.netlify.app',
            origin: 'https://tuna222.netlify.app'
        };

        assert.equal((await handler({ httpMethod: 'GET', headers })).statusCode, 405);
        assert.equal((await handler({
            httpMethod: 'POST',
            headers: { host: headers.host, origin: 'https://attacker.example' },
            body: '{}'
        })).statusCode, 403);
        assert.equal((await handler({
            httpMethod: 'POST',
            headers,
            body: '{'
        })).statusCode, 400);

        process.env.ADMIN_FALLBACK_CODE = 'short';
        process.env.ADMIN_FALLBACK_UID = 'admin-uid';
        process.env.FIREBASE_SERVICE_ACCOUNT_JSON = '{}';
        const response = await handler({
            httpMethod: 'POST',
            headers,
            body: JSON.stringify({ code: 'short' })
        });
        assert.equal(response.statusCode, 503);
    } finally {
        envKeys.forEach((key) => {
            if (originalEnv[key] === undefined) {
                delete process.env[key];
            } else {
                process.env[key] = originalEnv[key];
            }
        });
    }
});

test('issues fallback tokens only for the configured, verified admin and rate-limits guesses', async () => {
    const environment = {
        ADMIN_FALLBACK_CODE: 'a'.repeat(24),
        ADMIN_FALLBACK_UID: 'admin-uid',
        FIREBASE_SERVICE_ACCOUNT_JSON: JSON.stringify({ project_id: 'enamon-41731' })
    };
    const validCode = environment.ADMIN_FALLBACK_CODE;

    const rateLimitedAdmin = createFakeFirebaseAdmin({});
    const rateLimitedHandler = createHandler(rateLimitedAdmin.sdk, environment);
    for (let attempt = 0; attempt < 5; attempt += 1) {
        assert.equal((await rateLimitedHandler(postRequest('wrong-code', '203.0.113.1'))).statusCode, 401);
    }
    const blockedResponse = await rateLimitedHandler(postRequest('wrong-code', '203.0.113.1'));
    assert.equal(blockedResponse.statusCode, 429);

    const unverifiedAdmin = createFakeFirebaseAdmin({ emailVerified: false });
    const unverifiedResponse = await createHandler(unverifiedAdmin.sdk, environment)(
        postRequest(validCode, '203.0.113.2')
    );
    assert.equal(unverifiedResponse.statusCode, 403);
    assert.deepEqual(unverifiedAdmin.issuedTokens, []);

    const nonAdmin = createFakeFirebaseAdmin({ isAdmin: false });
    const nonAdminResponse = await createHandler(nonAdmin.sdk, environment)(
        postRequest(validCode, '203.0.113.3')
    );
    assert.equal(nonAdminResponse.statusCode, 403);
    assert.deepEqual(nonAdmin.issuedTokens, []);

    const authorizedAdmin = createFakeFirebaseAdmin({});
    const authorizedResponse = await createHandler(authorizedAdmin.sdk, environment)(
        postRequest(validCode, '203.0.113.4')
    );
    assert.equal(authorizedResponse.statusCode, 200);
    assert.equal(JSON.parse(authorizedResponse.body).customToken, 'test-token-admin-uid');
});
