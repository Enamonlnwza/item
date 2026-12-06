# Item Tracker Web Application

ระบบติดตามสินค้าที่รองรับการทำงานแบบ **Real-time**! เมื่อเปิดใช้งาน Firebase Mode ทุกคนจะเห็นข้อมูลที่อัพเดทแบบทันทีโดยไม่ต้อง refresh หน้า

## ✨ คุณสมบัติ

- 🔥 **Real-time Sync** - ข้อมูลอัพเดทแบบทันที (ต้องตั้งค่า Firebase)
- 💾 **Offline Mode** - ใช้งานได้ทันทีด้วย localStorage
- 📱 **Responsive Design** - ใช้งานได้ทั้งบนมือถือและคอมพิวเตอร์
- 👨‍💼 **Admin Panel** - จัดการสินค้าและสถานะได้ง่าย
- 📊 **Order History** - ดูประวัติการสั่งซื้อและรายการที่ได้รับแล้ว

---

## 🚀 เริ่มต้นใช้งาน Real-time Mode

หากต้องการใช้ Real-time Mode (เห็นข้อมูลแบบทันที):

1. **อ่านคู่มือเริ่มต้น**: `REALTIME-SETUP.md`
2. **อ่านคู่มือละเอียด**: `README-firebase.md`
3. **ตั้งค่า Firebase**: ไปที่หน้า `firebase-toggle.html`

> 💡 **หมายเหตุ**: ระบบสามารถใช้งานได้ทันทีด้วย localStorage โดยไม่ต้องตั้งค่า Firebase

## 📁 Project Structure

```
item-tracker-web/
├── public/
│   ├── index.html              # หน้าหลัก - ค้นหาลูกค้า
│   ├── order-list.html         # รายการสินค้าของลูกค้า
│   ├── admin.html              # เพิ่มข้อมูลสินค้า (Admin)
│   ├── admin-ops.html          # แผงจัดการสินค้า (Admin)
│   ├── history.html            # ประวัติการสั่งซื้อ
│   ├── firebase-toggle.html    # ตั้งค่า Firebase Mode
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

### วิธีที่ 1: ใช้งานแบบธรรมดา (Offline Mode)

1. เปิดไฟล์ `public/index.html` ในเบราว์เซอร์
2. เริ่มใช้งานได้เลย! (ข้อมูลจะเก็บใน localStorage)

### วิธีที่ 2: ใช้งานแบบ Real-time (ต้องตั้งค่า Firebase)

1. **ตั้งค่า Firebase**:
   - ดูคู่มือใน `REALTIME-SETUP.md` (เริ่มต้น)
   - หรือ `README-firebase.md` (ละเอียด)

2. **เปิดใช้งาน Real-time Mode**:
   - ไปที่หน้า `firebase-toggle.html`
   - คลิก "🔥 เปิดใช้ Firebase (Real-time)"

3. **พร้อมใช้งาน!** ทุกคนจะเห็นข้อมูลที่อัพเดทแบบทันที

---

## 📖 เอกสารเพิ่มเติม

- **`REALTIME-SETUP.md`** - คู่มือเริ่มต้นใช้งาน Real-time Mode (3 ขั้นตอน)
- **`README-firebase.md`** - คู่มือตั้งค่า Firebase แบบละเอียด พร้อม troubleshooting

---

## 🚀 Deploy on Netlify

The site is static HTML in `public/`. `netlify.toml` configures Netlify to publish that directory without running the unrelated Create React App build.

For Google sign-in, add the production hostname shown in Netlify under Firebase Authentication → Settings → Authorized domains. Firebase mode is stored per browser origin, so enable it once on the deployed site.

---

## 🔐 การใช้งาน Admin

1. ไปที่หน้าแรก
2. คลิกปุ่ม 🦔 (มุมขวาบน)
3. เมื่อเปิด Firebase Mode ให้ลงชื่อเข้าใช้ด้วยบัญชี Google ที่ UID ได้รับอนุญาตใน `adminUids`
4. Offline Mode เก็บข้อมูลในเบราว์เซอร์เครื่องนั้นเท่านั้น และไม่ใช่ระบบยืนยันตัวตน

---

## 💡 Tips

- **Real-time Mode**: เหมาะสำหรับใช้งานจริง หลายคนดูพร้อมกันได้
- **Offline Mode**: เหมาะสำหรับทดสอบหรือใช้งานคนเดียว
- สามารถสลับระหว่างโหมดได้ตลอดเวลา
- ข้อมูลใน localStorage จะยังอยู่แม้เปิด Firebase Mode
- ใน Firebase Mode รายการสั่งซื้ออ่านได้สาธารณะ ห้ามบันทึกข้อมูลลับหรือข้อมูลส่วนตัว

---

## 🆘 ปัญหาที่พบบ่อย

ดูใน `REALTIME-SETUP.md` หรือ `README-firebase.md` ส่วน Troubleshooting