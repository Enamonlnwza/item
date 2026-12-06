# 🚀 คู่มือเริ่มต้นใช้งาน Real-time Mode

## ภาพรวม

ระบบติดตามสินค้าของคุณตอนนี้รองรับ **Real-time Mode** แล้ว! เมื่อเปิดใช้งาน ทุกคนจะเห็นข้อมูลที่อัพเดทแบบทันทีโดยไม่ต้อง refresh หน้า

---

## ⚡ เริ่มต้นใช้งาน

### 1️⃣ สร้าง Firebase Project

1. ไปที่ [Firebase Console](https://console.firebase.google.com/)
2. สร้างโปรเจ็กต์ใหม่
3. สร้าง **Realtime Database** ใน locked mode

### 2️⃣ ตั้งค่า Firebase Config

ไฟล์ `public/firebase-config.js` ตั้งค่าไว้สำหรับ Firebase project `enamon-41731` แล้ว หากจะใช้ project อื่น ให้แทน config ทั้งชุดด้วยค่าจาก Firebase Console

### 3️⃣ เปิด Authentication และ Rules

1. เปิด Google provider ใน Firebase Authentication และเพิ่มโดเมนเว็บใน Authorized domains
2. วางกฎจาก `database.rules.json` ใน Realtime Database → Rules แล้วกด Publish
3. เปิด `firebase-toggle.html` แล้วเปิด Firebase Mode
4. เข้า `admin.html` และลงชื่อเข้าใช้ Google; คัดลอก UID ที่หน้าเว็บแสดง
5. เพิ่ม `adminUids/<UID>` ใน Realtime Database โดยตั้งค่าเป็น boolean `true`
6. โหลดหน้า admin ใหม่และเข้าสู่ระบบอีกครั้ง

**อย่าเปิด Firebase Mode ก่อน Publish Rules:** Rules ที่ Console แสดงอยู่ใน `enamon-41731` ยังเปิดอ่าน/เขียนที่ root ให้สาธารณะ หากบัญชีของคุณไม่มีสิทธิ์จัดการ Authentication หรือ Rules ให้ผู้มีสิทธิ์เจ้าของโปรเจกต์ดำเนินการก่อน

### 4️⃣ ใช้งาน Real-time Mode

**วิธีที่ 1: ผ่านหน้า Settings (แนะนำ)**
- ไปที่หน้า `firebase-toggle.html`
- คลิกปุ่ม "🔥 เปิดใช้ Firebase (Real-time)"

**วิธีที่ 2: ผ่าน Console**
- กด F12 เปิด Developer Console
- พิมพ์: `localStorage.setItem('useFirebase', 'true'); location.reload();`

---

## 📋 ไฟล์ที่เกี่ยวข้อง

### ไฟล์หลัก
- `public/firebase-config.js` - ตั้งค่า Firebase config
- `public/firebase-utils.js` - ฟังก์ชันสำหรับจัดการ Firebase
- `public/firebase-toggle.html` - หน้าตั้งค่า Firebase mode

### ไฟล์ที่อัพเดทแล้ว
- `public/index.html` - รองรับ real-time sync สำหรับ recent customers
- `public/order-list.html` - ดูรายการสินค้าแบบ real-time
- `public/admin.html` - เพิ่มสินค้าแบบ real-time
- `public/admin-ops.html` - จัดการสินค้าแบบ real-time
- `public/history.html` - ดูประวัติแบบ real-time

### เอกสาร
- `README-firebase.md` - คู่มือตั้งค่า Firebase แบบละเอียด
- `REALTIME-SETUP.md` - ไฟล์นี้ (คู่มือเริ่มต้น)

---

## 🎯 คุณสมบัติ Real-time

เมื่อเปิดใช้งาน Firebase Mode:

✅ **Sync แบบทันที** - เมื่อ admin เพิ่ม/แก้ไขสินค้า ลูกค้าจะเห็นทันที  
✅ **หลายคนดูพร้อมกัน** - หลายคนเปิดดูได้พร้อมกันโดยไม่สับสน  
✅ **ข้อมูลไม่หาย** - ข้อมูลเก็บใน Cloud ไม่หายแม้ปิดเบราว์เซอร์  
✅ **ข้อมูลบน Cloud** - ข้อมูลเก็บใน Firebase Realtime Database

---

## 🔄 สลับระหว่าง Modes

### Real-time Mode (Firebase)
- ✅ เห็นข้อมูลแบบ real-time
- ✅ หลายคนดูพร้อมกันได้
- ❌ ต้องมีอินเทอร์เน็ต
- ❌ ต้องตั้งค่า Firebase ก่อน

### Offline Mode (localStorage)
- ✅ ใช้ได้ทันทีไม่ต้องตั้งค่า
- ✅ ใช้ได้แม้ไม่มีอินเทอร์เน็ต
- ❌ ไม่ sync กัน
- ❌ ข้อมูลแยกตามเบราว์เซอร์

---

## 🆘 ปัญหาที่พบบ่อย

### "Firebase SDK ไม่พบ!"
→ ตรวจสอบการเชื่อมต่ออินเทอร์เน็ต

### "Permission denied"
→ ตรวจสอบ Security Rules ใน Firebase Console

### ข้อมูลไม่ sync
→ ตรวจสอบว่าเปิด Firebase mode แล้ว
→ ตรวจสอบ Firebase config ถูกต้อง

### ต้องการความช่วยเหลือ
→ ดู `README-firebase.md` สำหรับรายละเอียดเพิ่มเติม
→ ตรวจสอบ Firebase Console สำหรับ error logs

---

## ✨ พร้อมใช้งานแล้ว!

เมื่อเปิด Firebase Mode ทุกคนสามารถอ่านรายการได้ แต่เฉพาะบัญชี Google ที่ UID อยู่ใน `adminUids` เท่านั้นที่เขียนข้อมูลได้
ชื่อลูกค้าและรายละเอียดรายการจึงเป็นข้อมูลสาธารณะ ห้ามใส่ข้อมูลส่วนตัวหรือข้อมูลลับ

**หมายเหตุ**: ข้อมูลเก่าที่อยู่ใน localStorage จะยังอยู่ แต่จะไม่ sync กัน หากต้องการย้ายข้อมูลไป Firebase ต้องทำด้วยตนเองหรือเขียน script สำหรับ migrate

