const crypto = require('crypto');
const admin = require('firebase-admin');

const DATABASE_URL = 'https://enamon-41731-default-rtdb.asia-southeast1.firebasedatabase.app';
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_ATTEMPTS = 5;
const MIN_CODE_LENGTH = 24;

function jsonResponse(statusCode, payload, extraHeaders) {
    return {
        statusCode,
        headers: Object.assign({
            'Content-Type': 'application/json; charset=utf-8',
            'Cache-Control': 'no-store'
        }, extraHeaders || {}),
        body: JSON.stringify(payload)
    };
}

function getHeader(headers, name) {
    const key = Object.keys(headers || {}).find((header) => header.toLowerCase() === name.toLowerCase());
    return key ? headers[key] : '';
}

function isSameOriginRequest(event) {
    const origin = getHeader(event.headers, 'origin');
    const host = getHeader(event.headers, 'host');
    if (!origin || !host) {
        return false;
    }

    try {
        return new URL(origin).host.toLowerCase() === host.toLowerCase();
    } catch (error) {
        return false;
    }
}

function getFirebaseAdminApp(firebaseAdminSdk, serviceAccountJson) {
    if (firebaseAdminSdk.apps.length) {
        return firebaseAdminSdk.app();
    }

    const serviceAccount = JSON.parse(serviceAccountJson);
    if (serviceAccount.project_id !== 'enamon-41731') {
        throw new Error('Firebase service account project does not match');
    }

    return firebaseAdminSdk.initializeApp({
        credential: firebaseAdminSdk.credential.cert(serviceAccount),
        databaseURL: DATABASE_URL
    });
}

function getClientIp(headers) {
    const netlifyIp = getHeader(headers, 'x-nf-client-connection-ip');
    return netlifyIp ? netlifyIp.trim() : 'unknown';
}

function isValidAdminUid(uid) {
    return typeof uid === 'string' &&
        uid.length > 0 &&
        uid.length <= 128 &&
        !/[.#$\/\[\]\u0000-\u001f]/.test(uid);
}

async function consumeAttempt(database, clientIp, now) {
    const ipHash = crypto.createHash('sha256').update(clientIp).digest('hex');
    const marker = crypto.randomBytes(16).toString('hex');
    const attemptRef = database.ref(`serverAuth/adminFallbackAttempts/${ipHash}`);
    const result = await attemptRef.transaction((current) => {
        const inWindow = current &&
            Number.isFinite(current.windowStartedAt) &&
            now >= current.windowStartedAt &&
            now - current.windowStartedAt < RATE_LIMIT_WINDOW_MS;
        const state = inWindow
            ? current
            : { windowStartedAt: now, count: 0 };
        const count = Number.isInteger(state.count) && state.count >= 0 ? state.count : 0;

        if (count >= RATE_LIMIT_MAX_ATTEMPTS) {
            return;
        }

        return {
            windowStartedAt: state.windowStartedAt,
            count: count + 1,
            marker
        };
    }, undefined, false);

    if (!result.committed || !result.snapshot.val() || result.snapshot.val().marker !== marker) {
        return null;
    }
    return attemptRef;
}

function constantTimeMatches(provided, expected) {
    const expectedBytes = Buffer.from(expected);
    const providedBytes = Buffer.from(provided);
    const candidate = Buffer.alloc(expectedBytes.length);
    providedBytes.copy(candidate, 0, 0, expectedBytes.length);
    const matches = crypto.timingSafeEqual(candidate, expectedBytes);
    return matches && providedBytes.length === expectedBytes.length;
}

function createHandler(firebaseAdminSdk, environment) {
    return async function(event) {
        if (event.httpMethod !== 'POST') {
            return jsonResponse(405, { error: 'รองรับเฉพาะคำขอ POST' }, { Allow: 'POST' });
        }
        if (!isSameOriginRequest(event)) {
            return jsonResponse(403, { error: 'คำขอนี้ไม่ได้มาจากเว็บไซต์ที่อนุญาต' });
        }
        if (typeof event.body !== 'string' || event.body.length > 2048) {
            return jsonResponse(400, { error: 'ข้อมูลคำขอไม่ถูกต้อง' });
        }

        let request;
        try {
            const body = event.isBase64Encoded
                ? Buffer.from(event.body, 'base64').toString('utf8')
                : event.body;
            request = JSON.parse(body);
        } catch (error) {
            return jsonResponse(400, { error: 'ข้อมูลคำขอไม่ถูกต้อง' });
        }
        if (!request || typeof request.code !== 'string' || Buffer.byteLength(request.code) > 256) {
            return jsonResponse(400, { error: 'ข้อมูลคำขอไม่ถูกต้อง' });
        }

        const expectedCode = environment.ADMIN_FALLBACK_CODE;
        const adminUid = environment.ADMIN_FALLBACK_UID;
        const serviceAccountJson = environment.FIREBASE_SERVICE_ACCOUNT_JSON;
        if (!expectedCode || Buffer.byteLength(expectedCode) < MIN_CODE_LENGTH ||
            Buffer.byteLength(expectedCode) > 256 ||
            !isValidAdminUid(adminUid) || !serviceAccountJson) {
            console.error('Admin fallback authentication is not fully configured.');
            return jsonResponse(503, { error: 'ระบบเข้าสู่ระบบด้วยรหัสยังไม่ได้ตั้งค่า' });
        }

        let app;
        try {
            app = getFirebaseAdminApp(firebaseAdminSdk, serviceAccountJson);
        } catch (error) {
            console.error('Unable to initialize Firebase Admin SDK:', error.message);
            return jsonResponse(503, { error: 'ไม่สามารถเชื่อมต่อระบบยืนยันตัวตนได้' });
        }

        try {
            const attemptRef = await consumeAttempt(app.database(), getClientIp(event.headers), Date.now());
            if (!attemptRef) {
                return jsonResponse(429, { error: 'ลองเข้าสู่ระบบหลายครั้งเกินไป โปรดลองใหม่ภายหลัง' }, {
                    'Retry-After': String(Math.ceil(RATE_LIMIT_WINDOW_MS / 1000))
                });
            }

            if (!constantTimeMatches(request.code, expectedCode)) {
                return jsonResponse(401, { error: 'รหัสไม่ถูกต้อง' });
            }

            const user = await app.auth().getUser(adminUid);
            const isAdmin = (await app.database().ref(`adminUids/${adminUid}`).once('value')).val() === true;
            if (!user.emailVerified || !isAdmin) {
                return jsonResponse(403, { error: 'บัญชีนี้ยังไม่ได้รับสิทธิ์ผู้ดูแลใน Firebase' });
            }

            await attemptRef.remove();
            const customToken = await app.auth().createCustomToken(adminUid);
            return jsonResponse(200, { customToken });
        } catch (error) {
            console.error('Firebase admin fallback request failed:', error.message);
            return jsonResponse(500, { error: 'เกิดข้อผิดพลาดในการเข้าสู่ระบบ กรุณาลองใหม่' });
        }
    };
}

exports.handler = createHandler(admin, process.env);
exports.createHandler = createHandler;
