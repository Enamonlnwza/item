// Firebase configuration for project enamon-41731.
const firebaseConfig = {
    apiKey: "AIzaSyBRaU1HH72Rv_3xcK8IqknGRfrAHBv2vrs",
    authDomain: "enamon-41731.firebaseapp.com",
    databaseURL: "https://enamon-41731-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "enamon-41731",
    storageBucket: "enamon-41731.firebasestorage.app",
    messagingSenderId: "385149976284",
    appId: "1:385149976284:web:831b8253c6ea8947d97e19",
    measurementId: "G-C9CGV6FXMZ"
};

// ตรวจสอบว่ามี Firebase SDK หรือยัง
if (typeof firebase === 'undefined') {
    console.error('Firebase SDK ไม่พบ! กรุณาเพิ่ม script tag ใน HTML');
}

// Initialize Firebase
let db = null;
let auth = null;
if (typeof firebase !== 'undefined') {
    // ตรวจสอบว่า config ถูกตั้งค่าหรือยัง
    const isConfigSet = firebaseConfig && 
                       firebaseConfig.apiKey !== 'YOUR_API_KEY' &&
                       firebaseConfig.projectId !== 'YOUR_PROJECT_ID' &&
                       firebaseConfig.databaseURL && 
                       firebaseConfig.databaseURL !== 'https://YOUR_PROJECT_ID-default-rtdb.firebaseio.com';
    
    if (isConfigSet) {
        try {
            // ตรวจสอบว่า initialize แล้วหรือยัง
            let app;
            try {
                app = firebase.app();
            } catch (e) {
                // ยังไม่ได้ initialize
                app = firebase.initializeApp(firebaseConfig);
            }
            db = firebase.database(app);
            if (typeof firebase.auth === 'function') {
                auth = firebase.auth(app);
            }
            console.log('✅ Firebase เชื่อมต่อสำเร็จ');
        } catch (error) {
            console.error('❌ Firebase initialization error:', error);
            console.warn('💡 ตรวจสอบ Firebase config ในไฟล์ firebase-config.js');
        }
    } else {
        console.warn('⚠️ Firebase config ยังไม่ได้ตั้งค่า กรุณาดูคำแนะนำใน README-firebase.md');
    }
}

