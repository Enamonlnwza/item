# Item Tracker Web Application

ระบบติดตามสินค้าทำงานด้วย Firebase **Real-time** เท่านั้น ทุกคนจะเห็นข้อมูลที่อัพเดทแบบทันทีโดยไม่ต้อง refresh หน้า

## ✨ คุณสมบัติ

- 🔥 **Real-time Sync** - ข้อมูลอัพเดทแบบทันทีผ่าน Firebase
- 📱 **Responsive Design** - ใช้งานได้ทั้งบนมือถือและคอมพิวเตอร์
- 👨‍💼 **Admin Panel** - จัดการสินค้าและสถานะได้ง่าย
- 📊 **Order History** - ดูประวัติการสั่งซื้อและรายการที่ได้รับแล้ว

---

## 🚀 เริ่มต้นใช้งาน Real-time Mode

ก่อนใช้งานต้องตั้งค่า Firebase และเผยแพร่ Database Rules:

1. **อ่านคู่มือเริ่มต้น**: `REALTIME-SETUP.md`
2. **อ่านคู่มือละเอียด**: `README-firebase.md`
3. ตรวจสอบสถานะการเชื่อมต่อได้ที่หน้า `firebase-toggle.html` (ไม่มีตัวเลือก Offline)

## 📁 Project Structure

```
item-tracker-web/
├── public/
│   ├── index.html              # หน้าหลัก - ค้นหาลูกค้า
│   ├── order-list.html         # รายการสินค้าของลูกค้า
│   ├── admin.html              # เพิ่มข้อมูลสินค้า (Admin)
│   ├── admin-ops.html          # แผงจัดการสินค้า (Admin)
│   ├── history.html            # ประวัติการสั่งซื้อ
│   ├── firebase-toggle.html    # ตรวจสอบสถานะ Firebase
│   ├── firebase-config.js      # Firebase configuration
│   ├── firebase-utils.js       # Firebase utility functions
│   ├── main.css                # CSS styles
│   └── styles/
├── src/                         # React components (optional)
├── README.md                    # ไฟล์นี้
├── REALTIME-SETUP.md           # คู่มือเริ่มต้น Real-time Mode
└── README-firebase.md           # คู่มือตั้งค่า Firebase แบบละเอียด
```

## 🛠️ Setup Instructions

1. **ตั้งค่า Firebase**:
   - ดูคู่มือใน `REALTIME-SETUP.md` (เริ่มต้น)
   - หรือ `README-firebase.md` (ละเอียด)
2. เปิดเว็บผ่าน HTTPS หรือ localhost แล้วระบบจะเชื่อม Firebase แบบเรียลไทม์โดยอัตโนมัติ

---

## 📖 เอกสารเพิ่มเติม

- **`REALTIME-SETUP.md`** - คู่มือเริ่มต้นใช้งาน Real-time Mode (3 ขั้นตอน)
- **`README-firebase.md`** - คู่มือตั้งค่า Firebase แบบละเอียด พร้อม troubleshooting

---

## 🚀 Deploy on Netlify

The site is static HTML in `public/`. `netlify.toml` configures Netlify to publish that directory without running the unrelated Create React App build and to deploy the admin fallback function.

For Google sign-in and custom-token sign-in, add the production hostname shown in Netlify under Firebase Authentication → Settings → Authorized domains. Firebase Real-time connects automatically; no per-browser mode needs to be enabled.

The optional admin fallback sign-in is available only on Netlify. In Netlify, open **Site configuration → Environment variables**, add these variables for the production deploy, then redeploy. Never commit or share their values:

- `ADMIN_FALLBACK_CODE`: use a new, private random value of at least 24 characters. Do not reuse a code shared in chat.
- `ADMIN_FALLBACK_UID`: the Firebase UID already marked `true` under `adminUids`.
- `FIREBASE_SERVICE_ACCOUNT_JSON`: the JSON credentials for a Firebase service account for project `enamon-41731`, with the permissions needed to verify the admin UID and create a Firebase custom token. Enter it directly in Netlify and keep it private.

After setting the variables, redeploy the site. The fallback endpoint limits attempts to five per IP per 15 minutes. Firebase Database Rules remain the authority for admin writes; the fallback only signs in as the configured, already-authorized UID.

---

## 🔐 การใช้งาน Admin

1. ไปที่หน้าแรก
2. คลิกปุ่ม 🦔 (มุมขวาบน)
3. ลงชื่อเข้าใช้ด้วย Google ที่ยืนยันอีเมล `tuna3005u@gmail.com` หรือ UID ที่ได้รับอนุญาตใน `adminUids`

---

## 💡 Tips

- ระบบต้องเชื่อมต่อ Firebase; จะไม่สลับไปใช้ localStorage เมื่อ Firebase ไม่พร้อม
- รายการสั่งซื้ออ่านได้สาธารณะ ห้ามบันทึกข้อมูลลับหรือข้อมูลส่วนตัว

---

## 🆘 ปัญหาที่พบบ่อย

ดูใน `REALTIME-SETUP.md` หรือ `README-firebase.md` ส่วน Troubleshooting