// Firebase Database Utility Functions
// ใช้สำหรับจัดการข้อมูล orders และ deliveredOrders แบบเรียลไทม์

function firebaseCustomerKey(customerName) {
    return encodeURIComponent(String(customerName)).replace(/\./g, '%2E');
}

function normalizeCustomerRecords(records) {
    const normalized = {};
    Object.keys(records || {}).forEach((key) => {
        let customerName = key;
        try {
            customerName = decodeURIComponent(key);
        } catch (error) {
            console.warn('Unable to decode Firebase customer key:', key, error);
        }
        normalized[customerName] = records[key];
    });
    return normalized;
}

function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (character) => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    })[character]);
}

function sanitizeWebUrl(value) {
    try {
        const url = new URL(String(value), window.location.href);
        return url.protocol === 'http:' || url.protocol === 'https:' ? url.href : '';
    } catch (error) {
        return '';
    }
}

function sanitizeImageUrl(value) {
    const imageUrl = String(value || '');
    if (/^data:image\/(?:avif|bmp|gif|jpeg|png|webp);base64,/i.test(imageUrl)) {
        return imageUrl;
    }
    return sanitizeWebUrl(imageUrl);
}

let firebaseAdminAuthorized = false;
let firebaseAdminAuthUnsubscribe = null;
let firebaseAdminCallbacks = [];
let firebaseAdminGate = null;
let firebaseAdminMessage = null;
let firebaseAdminSignOutButton = null;
const FIREBASE_ADMIN_EMAIL = 'tuna3005u@gmail.com';

function getFirebaseAdminGate() {
    if (firebaseAdminGate) {
        return firebaseAdminGate;
    }

    firebaseAdminGate = document.createElement('div');
    firebaseAdminGate.className = 'modal-backdrop';
    firebaseAdminGate.style.zIndex = '20000';
    firebaseAdminGate.style.display = 'none';
    firebaseAdminGate.innerHTML = `
        <div class="modal">
            <h3>เข้าสู่ระบบผู้ดูแล</h3>
            <p>เลือกวิธีเข้าสู่ระบบ</p>
            <div id="firebaseAdminSignInOptions">
                <button id="firebaseAdminSignIn" class="admin-btn" type="button">เข้าสู่ระบบด้วยบัญชี Google</button>
                <button id="firebaseAdminShowCode" class="admin-btn small back-btn" type="button" style="display:none">เข้าสู่ระบบด้วยรหัสสำรอง</button>
            </div>
            <div id="firebaseAdminCodePanel" style="display:none">
                <form id="firebaseAdminCodeForm">
                    <label for="firebaseAdminCode">รหัสสำรอง</label>
                    <input id="firebaseAdminCode" class="admin-input" type="password" autocomplete="off" maxlength="256" required>
                    <button id="firebaseAdminSubmitCode" class="admin-btn" type="submit">เข้าสู่ระบบด้วยรหัส</button>
                </form>
                <button id="firebaseAdminBackToMethods" class="admin-btn small back-btn" type="button">กลับไปเลือกวิธี</button>
            </div>
            <p id="firebaseAdminMessage" role="status" aria-live="polite" style="margin-top:12px"></p>
            <button id="firebaseAdminSignOut" class="admin-btn small back-btn" type="button" style="display:none">เปลี่ยนบัญชี</button>
        </div>
    `;
    document.body.appendChild(firebaseAdminGate);
    firebaseAdminMessage = firebaseAdminGate.querySelector('#firebaseAdminMessage');

    const signInOptions = firebaseAdminGate.querySelector('#firebaseAdminSignInOptions');
    const codePanel = firebaseAdminGate.querySelector('#firebaseAdminCodePanel');
    const codeInput = firebaseAdminGate.querySelector('#firebaseAdminCode');
    const codeForm = firebaseAdminGate.querySelector('#firebaseAdminCodeForm');
    const submitCodeButton = firebaseAdminGate.querySelector('#firebaseAdminSubmitCode');
    const showCodeButton = firebaseAdminGate.querySelector('#firebaseAdminShowCode');
    const hostname = window.location.hostname.toLowerCase();
    const isNetlifyHost = hostname.endsWith('.netlify.app');
    showCodeButton.style.display = isNetlifyHost ? 'block' : 'none';

    showCodeButton.addEventListener('click', function() {
        firebaseAdminMessage.textContent = '';
        signInOptions.style.display = 'none';
        codePanel.style.display = 'block';
        codeInput.focus();
    });

    firebaseAdminGate.querySelector('#firebaseAdminBackToMethods').addEventListener('click', function() {
        firebaseAdminMessage.textContent = '';
        codeInput.value = '';
        codePanel.style.display = 'none';
        signInOptions.style.display = 'block';
    });

    codeForm.addEventListener('submit', async function(event) {
        event.preventDefault();
        const code = codeInput.value;
        if (!code) {
            firebaseAdminMessage.textContent = 'กรุณากรอกรหัสสำรอง';
            return;
        }
        if (!auth) {
            firebaseAdminMessage.textContent = 'Firebase Authentication ยังไม่พร้อมใช้งาน';
            return;
        }

        submitCodeButton.disabled = true;
        firebaseAdminMessage.textContent = 'กำลังตรวจสอบรหัส...';
        try {
            const response = await fetch('/.netlify/functions/admin-fallback', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ code })
            });
            let result;
            try {
                result = await response.json();
            } catch (error) {
                throw new Error('เซิร์ฟเวอร์ส่งข้อมูลไม่ถูกต้อง');
            }

            if (!response.ok) {
                throw new Error(result.error || 'เข้าสู่ระบบด้วยรหัสไม่สำเร็จ');
            }
            if (typeof result.customToken !== 'string' || !result.customToken) {
                throw new Error('เซิร์ฟเวอร์ไม่ได้ส่ง token สำหรับเข้าสู่ระบบ');
            }

            await auth.signInWithCustomToken(result.customToken);
            firebaseAdminMessage.textContent = '';
        } catch (error) {
            console.error('Firebase fallback sign-in failed:', error.code || error.message);
            if (error.code === 'auth/unauthorized-domain') {
                firebaseAdminMessage.textContent = `โดเมน ${window.location.hostname} ยังไม่ได้รับอนุญาตใน Firebase Authentication → Settings → Authorized domains`;
            } else {
                firebaseAdminMessage.textContent = error.message || 'เข้าสู่ระบบด้วยรหัสไม่สำเร็จ';
            }
        } finally {
            codeInput.value = '';
            submitCodeButton.disabled = false;
        }
    });

    firebaseAdminGate.querySelector('#firebaseAdminSignIn').addEventListener('click', async function() {
        const provider = new firebase.auth.GoogleAuthProvider();
        provider.setCustomParameters({ prompt: 'select_account' });

        try {
            await auth.signInWithPopup(provider);
        } catch (error) {
            console.error('Firebase sign-in failed:', error);
            if (error.code === 'auth/popup-blocked') {
                try {
                    await auth.signInWithRedirect(provider);
                    return;
                } catch (redirectError) {
                    console.error('Firebase redirect sign-in failed:', redirectError);
                    error = redirectError;
                }
            }

            if (error.code === 'auth/unauthorized-domain') {
                firebaseAdminMessage.textContent = `โดเมน ${window.location.hostname} ยังไม่ได้รับอนุญาตใน Firebase Authentication → Settings → Authorized domains`;
            } else {
                firebaseAdminMessage.textContent = 'เข้าสู่ระบบไม่สำเร็จ: ' + (error.message || 'เกิดข้อผิดพลาดที่ไม่ทราบสาเหตุ');
            }
        }
    });

    firebaseAdminGate.querySelector('#firebaseAdminSignOut').addEventListener('click', async function() {
        try {
            await auth.signOut();
            firebaseAdminMessage.textContent = '';
        } catch (error) {
            console.error('Firebase sign-out failed:', error);
            firebaseAdminMessage.textContent = 'ออกจากระบบไม่สำเร็จ: ' + error.message;
        }
    });

    return firebaseAdminGate;
}

function runFirebaseAdminCallbacks() {
    const callbacks = firebaseAdminCallbacks.splice(0);
    callbacks.forEach((callback) => {
        Promise.resolve().then(callback).catch((error) => {
            console.error('Firebase admin action failed:', error);
            alert('เกิดข้อผิดพลาด: ' + error.message);
        });
    });
}

function getFirebaseAdminSignOutButton() {
    if (firebaseAdminSignOutButton) {
        return firebaseAdminSignOutButton;
    }

    firebaseAdminSignOutButton = document.createElement('button');
    firebaseAdminSignOutButton.className = 'admin-btn small';
    firebaseAdminSignOutButton.type = 'button';
    firebaseAdminSignOutButton.textContent = 'ออกจากระบบผู้ดูแล';
    firebaseAdminSignOutButton.style.cssText = 'position:fixed;top:18px;right:76px;z-index:10002;display:none';
    firebaseAdminSignOutButton.addEventListener('click', async function() {
        try {
            await auth.signOut();
        } catch (error) {
            console.error('Firebase sign-out failed:', error);
            alert('ออกจากระบบไม่สำเร็จ: ' + error.message);
        }
    });
    document.body.appendChild(firebaseAdminSignOutButton);
    return firebaseAdminSignOutButton;
}

function requireFirebaseAdmin(onAuthorized) {
    useFirebase();

    if (firebaseAdminAuthorized) {
        if (onAuthorized) {
            Promise.resolve().then(onAuthorized).catch((error) => {
                console.error('Firebase admin action failed:', error);
                alert('เกิดข้อผิดพลาด: ' + error.message);
            });
        }
        return;
    }

    const gate = getFirebaseAdminGate();
    gate.style.display = 'flex';

    if (onAuthorized) {
        if (firebaseAdminAuthorized) {
            Promise.resolve().then(onAuthorized).catch((error) => {
                console.error('Firebase admin action failed:', error);
                alert('เกิดข้อผิดพลาด: ' + error.message);
            });
        } else {
            firebaseAdminCallbacks.push(onAuthorized);
        }
    }

    if (!auth) {
        firebaseAdminMessage.textContent = 'Firebase Authentication ยังไม่พร้อมใช้งาน';
        return;
    }

    if (firebaseAdminAuthUnsubscribe) {
        return;
    }

    firebaseAdminAuthUnsubscribe = auth.onAuthStateChanged(async (user) => {
        firebaseAdminAuthorized = false;
        if (firebaseAdminSignOutButton) {
            firebaseAdminSignOutButton.style.display = 'none';
        }

        if (!user) {
            gate.style.display = 'flex';
            gate.querySelector('#firebaseAdminSignOut').style.display = 'none';
            return;
        }

        gate.querySelector('#firebaseAdminSignOut').style.display = 'inline-block';
        if (!user.emailVerified) {
            firebaseAdminMessage.textContent = 'บัญชี Google นี้ยังไม่ผ่านการยืนยันอีเมล';
            return;
        }

        try {
            const hasAllowedEmail = user.email && user.email.toLowerCase() === FIREBASE_ADMIN_EMAIL;
            if (!hasAllowedEmail) {
                const snapshot = await db.ref(`adminUids/${encodeURIComponent(user.uid)}`).once('value');
                if (snapshot.val() !== true) {
                    firebaseAdminMessage.textContent = `ยังไม่มีสิทธิ์ผู้ดูแล อีเมลที่อนุญาตคือ ${FIREBASE_ADMIN_EMAIL} หรือบันทึก UID นี้ใน Realtime Database ที่ adminUids/${user.uid} ด้วยค่า true`;
                    return;
                }
            }

            if (!auth.currentUser || auth.currentUser.uid !== user.uid) {
                return;
            }

            firebaseAdminAuthorized = true;
            gate.style.display = 'none';
            getFirebaseAdminSignOutButton().style.display = 'block';
            runFirebaseAdminCallbacks();
        } catch (error) {
            console.error('Unable to verify Firebase admin access:', error);
            firebaseAdminMessage.textContent = 'ตรวจสอบสิทธิ์ไม่สำเร็จ: ' + error.message;
        }
    }, (error) => {
        console.error('Firebase auth state error:', error);
        firebaseAdminMessage.textContent = 'ตรวจสอบสถานะการเข้าสู่ระบบไม่สำเร็จ: ' + error.message;
    });
}

// ตรวจสอบว่า Firebase พร้อมใช้งานหรือไม่
function isFirebaseReady() {
    return typeof firebase !== 'undefined' && db !== null;
}

// ระบบนี้ใช้ Firebase Real-time เท่านั้น
function useFirebase() {
    if (!isFirebaseReady()) {
        throw new Error('Firebase ยังไม่พร้อมใช้งาน กรุณาตรวจสอบ firebase-config.js และการเชื่อมต่อ');
    }
    return true;
}

// ============ Orders Management ============

// ดึงข้อมูล orders ทั้งหมด (real-time listener)
function subscribeOrders(callback) {
    useFirebase();

    const ordersRef = db.ref('orders');
    const listener = ordersRef.on('value', (snapshot) => {
        const data = normalizeCustomerRecords(snapshot.val());
        callback(data);
    });

    // return unsubscribe function
    return () => ordersRef.off('value', listener);
}

// ดึงข้อมูล orders ของลูกค้าบางคน (real-time listener)
function subscribeCustomerOrders(customerName, callback) {
    useFirebase();
    
    const customerRef = db.ref(`orders/${firebaseCustomerKey(customerName)}`);
    const listener = customerRef.on('value', (snapshot) => {
        const data = snapshot.val() || [];
        callback(Array.isArray(data) ? data : []);
    });
    
    return () => customerRef.off('value', listener);
}

// ดึงข้อมูล orders (ครั้งเดียว, ไม่ real-time)
async function getOrders() {
    useFirebase();

    try {
        const snapshot = await db.ref('orders').once('value');
        return normalizeCustomerRecords(snapshot.val());
    } catch (error) {
        console.error('Error getting orders:', error);
        throw error;
    }
}

// เพิ่ม order ใหม่
async function addOrder(customerName, orderData) {
    useFirebase();

    try {
        const customerRef = db.ref(`orders/${firebaseCustomerKey(customerName)}`);
        const result = await customerRef.transaction((currentOrders) => {
            const ordersArray = Array.isArray(currentOrders) ? currentOrders.slice() : [];
            ordersArray.push(orderData);
            return ordersArray;
        });
        if (!result.committed) {
            throw new Error('Unable to add order');
        }
    } catch (error) {
        console.error('Error adding order:', error);
        throw error;
    }
}

// อัพเดท order
async function updateOrder(customerName, orderIndex, orderData) {
    useFirebase();

    try {
        const orderRef = db.ref(`orders/${firebaseCustomerKey(customerName)}/${orderIndex}`);
        await orderRef.set(orderData);
    } catch (error) {
        console.error('Error updating order:', error);
        throw error;
    }
}

// ลบ order
async function deleteOrder(customerName, orderIndex) {
    useFirebase();

    try {
        if (!Number.isInteger(orderIndex) || orderIndex < 0) {
            throw new Error('Invalid order index');
        }
        const customerRef = db.ref(`orders/${firebaseCustomerKey(customerName)}`);
        const result = await customerRef.transaction((currentOrders) => {
            if (!Array.isArray(currentOrders) || !currentOrders[orderIndex]) {
                return;
            }
            const orders = currentOrders.slice();
            orders.splice(orderIndex, 1);
            return orders.length ? orders : null;
        });
        if (!result.committed) {
            throw new Error('Order not found');
        }
    } catch (error) {
        console.error('Error deleting order:', error);
        throw error;
    }
}

// ============ Delivered Orders Management ============

// ดึงข้อมูล delivered orders ทั้งหมด (real-time listener)
function subscribeDeliveredOrders(callback) {
    useFirebase();

    const deliveredRef = db.ref('deliveredOrders');
    const listener = deliveredRef.on('value', (snapshot) => {
        const data = normalizeCustomerRecords(snapshot.val());
        callback(data);
    });
    
    return () => deliveredRef.off('value', listener);
}

// ดึงข้อมูล delivered orders (ครั้งเดียว)
async function getDeliveredOrders() {
    useFirebase();

    try {
        const snapshot = await db.ref('deliveredOrders').once('value');
        return normalizeCustomerRecords(snapshot.val());
    } catch (error) {
        console.error('Error getting delivered orders:', error);
        throw error;
    }
}

// เพิ่ม delivered order
async function addDeliveredOrder(customerName, orderData) {
    useFirebase();

    try {
        const customerRef = db.ref(`deliveredOrders/${firebaseCustomerKey(customerName)}`);
        const result = await customerRef.transaction((currentOrders) => {
            const ordersArray = Array.isArray(currentOrders) ? currentOrders.slice() : [];
            ordersArray.push(orderData);
            return ordersArray;
        });
        if (!result.committed) {
            throw new Error('Unable to add delivered order');
        }
    } catch (error) {
        console.error('Error adding delivered order:', error);
        throw error;
    }
}

// ย้าย order ไปยัง delivered orders
async function moveOrderToDelivered(customerName, orderIndex) {
    useFirebase();

    try {
        // ดึง order ที่ต้องการย้าย
        const orderRef = db.ref(`orders/${firebaseCustomerKey(customerName)}/${orderIndex}`);
        const orderSnapshot = await orderRef.once('value');
        const orderData = orderSnapshot.val();
        
        if (!orderData) {
            return Promise.reject(new Error('Order not found'));
        }
        
        // เพิ่มเข้า delivered orders
        const migrated = Object.assign({}, orderData, {
            deliveredAt: Date.now(),
            status: 'ได้รับแล้ว'
        });
        await addDeliveredOrder(customerName, migrated);
        
        // ลบออกจาก orders
        await deleteOrder(customerName, orderIndex);
        
        return Promise.resolve();
    } catch (error) {
        console.error('Error moving order to delivered:', error);
        return Promise.reject(error);
    }
}

// ============ Helper Functions ============

// ตรวจสอบสถานะ Firebase
function getFirebaseStatus() {
    return {
        ready: isFirebaseReady()
    };
}

