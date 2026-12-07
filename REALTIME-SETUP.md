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
3. เปิด `admin.html` และลงชื่อเข้าใช้ด้วย Google ที่ยืนยันอีเมล `tuna3005u@gmail.com`
4. บัญชี Google อื่นต้องเพิ่ม UID ที่ `adminUids/<UID>` ด้วยค่า boolean `true` จึงจะเป็นแอดมินได้

**อย่าใช้งานก่อน Publish Rules:** Rules ที่ Console แสดงอยู่ใน `enamon-41731` ยังเปิดอ่าน/เขียนที่ root ให้สาธารณะ หากบัญชีของคุณไม่มีสิทธิ์จัดการ Authentication หรือ Rules ให้ผู้มีสิทธิ์เจ้าของโปรเจกต์ดำเนินการก่อน

### 4️⃣ ใช้งาน Real-time Mode

ระบบใช้ Firebase Real-time อัตโนมัติ ไม่มี Offline/localStorage mode หน้า `firebase-toggle.html` มีไว้ตรวจสอบสถานะการเชื่อมต่อเท่านั้น

---

## 📋 ไฟล์ที่เกี่ยวข้อง

### ไฟล์หลัก
- `public/firebase-config.js` - ตั้งค่า Firebase config
- `public/firebase-utils.js` - ฟังก์ชันสำหรับจัดการ Firebase
- `public/firebase-toggle.html` - หน้าตรวจสอบสถานะ Firebase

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

เมื่อใช้งาน Firebase:

✅ **Sync แบบทันที** - เมื่อ admin เพิ่ม/แก้ไขสินค้า ลูกค้าจะเห็นทันที  
✅ **หลายคนดูพร้อมกัน** - หลายคนเปิดดูได้พร้อมกันโดยไม่สับสน  
✅ **ข้อมูลไม่หาย** - ข้อมูลเก็บใน Cloud ไม่หายแม้ปิดเบราว์เซอร์  
✅ **ข้อมูลบน Cloud** - ข้อมูลเก็บใน Firebase Realtime Database

---

## 🔄 การเชื่อมต่อ

ระบบเชื่อมต่อ Firebase Real-time โดยอัตโนมัติ ไม่มี Offline/localStorage mode หน้า `firebase-toggle.html` ใช้ตรวจสอบสถานะเท่านั้น หาก Firebase ไม่พร้อม แอปจะแจ้งข้อผิดพลาดแทนการบันทึกข้อมูลในเครื่อง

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

ทุกคนสามารถอ่านรายการได้ แต่เฉพาะบัญชี Google ที่ยืนยันอีเมล `tuna3005u@gmail.com` หรือ UID อยู่ใน `adminUids` เท่านั้นที่เขียนข้อมูลได้
ชื่อลูกค้าและรายละเอียดรายการจึงเป็นข้อมูลสาธารณะ ห้ามใส่ข้อมูลส่วนตัวหรือข้อมูลลับ

**หมายเหตุ**: ข้อมูลเก่าที่อยู่ใน localStorage จะยังอยู่ แต่จะไม่ sync กัน หากต้องการย้ายข้อมูลไป Firebase ต้องทำด้วยตนเองหรือเขียน script สำหรับ migrate

