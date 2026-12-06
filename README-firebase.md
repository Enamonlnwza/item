# 🔥 คู่มือการตั้งค่า Firebase Realtime Database

คู่มือนี้จะช่วยคุณตั้งค่า Firebase Realtime Database เพื่อให้ระบบติดตามสินค้าทำงานแบบเรียลไทม์ได้ โดยที่ทุกคนสามารถเห็นข้อมูลที่อัพเดทแบบทันที

## 📋 สารบัญ
1. [สร้าง Firebase Project](#สร้าง-firebase-project)
2. [ตั้งค่า Realtime Database](#ตั้งค่า-realtime-database)
3. [กำหนดค่า Firebase Config](#กำหนดค่า-firebase-config)
4. [เผยแพร่ Database Rules](#เผยแพร่-database-rules)
5. [เปิด Firebase Authentication](#เปิด-firebase-authentication-และกำหนดผู้ดูแล)
6. [เปิดใช้งาน Firebase Mode](#เปิดใช้งาน-firebase-mode)
7. [ทดสอบการทำงาน](#ทดสอบการทำงาน)

---

## 1. สร้าง Firebase Project

### ขั้นตอนที่ 1: ไปที่ Firebase Console
1. เปิดเบราว์เซอร์และไปที่ [Firebase Console](https://console.firebase.google.com/)
2. เข้าสู่ระบบด้วยบัญชี Google

### ขั้นตอนที่ 2: สร้าง Project ใหม่
1. คลิกปุ่ม **"Add project"** หรือ **"เพิ่มโปรเจ็กต์"**
2. ตั้งชื่อโปรเจ็กต์ (เช่น: `item-tracker-realtime`)
3. คลิก **"Continue"**
4. เลือกเปิดหรือปิด Google Analytics (แนะนำให้เปิดไว้)
5. คลิก **"Create project"** และรอให้สร้างเสร็จ

---

## 2. ตั้งค่า Realtime Database

### ขั้นตอนที่ 1: สร้าง Realtime Database
1. ในหน้า Firebase Console ของโปรเจ็กต์คุณ คลิก **"Realtime Database"** จากเมนูด้านซ้าย
2. คลิกปุ่ม **"Create Database"**

### ขั้นตอนที่ 2: เลือก Location
1. เลือก location ที่ใกล้ที่สุด (แนะนำ: `asia-southeast1` สำหรับประเทศไทย)
2. คลิก **"Next"**

### ขั้นตอนที่ 3: สร้าง Database แบบ Locked
1. เลือก **"Start in locked mode"** เพื่อปิดการอ่าน/เขียนจากผู้ที่ยังไม่มีสิทธิ์
2. คลิก **"Enable"** เพื่อสร้าง database

## 3. กำหนดค่า Firebase Config

ไฟล์ `public/firebase-config.js` ถูกตั้งค่าจริงสำหรับ Web app ของโปรเจกต์ `enamon-41731` แล้ว หากใช้ Firebase project อื่น ให้คัดลอก config จาก Project settings → Your apps แล้วแทนค่าทั้งชุดในไฟล์ดังกล่าว

**สำคัญ:** ตรวจสอบว่า `databaseURL` ชี้ไปยัง Realtime Database ของโปรเจกต์ที่เลือก

---

## 4. เผยแพร่ Database Rules

เปิด Realtime Database → **Rules** แล้ววางเนื้อหาจาก [`database.rules.json`](./database.rules.json) จากนั้นกด **Publish** ก่อนตั้งค่าผู้ดูแล

กฎอนุญาตให้ทุกคนอ่าน `orders` และ `deliveredOrders` เพื่อคงการค้นหา/ดูรายการสาธารณะ แต่อนุญาตให้เขียนได้เฉพาะผู้ใช้ที่ยืนยันอีเมลแล้วและ UID อยู่ใน `adminUids` เท่านั้น ดังนั้นชื่อลูกค้าและรายละเอียดสินค้าในสอง path นี้ยังเป็นข้อมูลสาธารณะ ห้ามเก็บข้อมูลส่วนตัวหรือข้อมูลลับไว้ที่นี่

**ก่อนเปิด Firebase Mode:** ตรวจสอบว่าได้ Publish กฎแล้ว ในโปรเจกต์ `enamon-41731` กฎที่ Console แสดงอยู่ยังอนุญาตอ่านและเขียนที่ root จึงห้ามเปิดใช้งาน Firebase Mode จนกว่าจะเปลี่ยนเป็นกฎจากไฟล์นี้ หาก Console แจ้งว่าต้องใช้สิทธิ์เจ้าของโปรเจกต์ ให้ผู้มีสิทธิ์ดำเนินการแทน โปรเจกต์นี้ยังมี path `/transactions` ซึ่งกฎชุดนี้ตั้งใจปิดสิทธิ์ไว้; ข้อมูลเดิมจะไม่ถูกลบ แต่แอป `expense-tracker-web` อาจอ่านหรือเขียน path นี้ไม่ได้

## 5. เปิด Firebase Authentication และกำหนดผู้ดูแล

1. ใน Firebase Console เปิด **Authentication → Sign-in method**
2. เปิดใช้งาน **Google** provider
3. ใน **Authentication → Settings → Authorized domains** เพิ่มโดเมนที่ใช้เปิดเว็บ
   - ใช้เว็บผ่าน HTTPS หรือ localhost; การเปิดไฟล์ด้วย `file://` ใช้ Google popup ไม่ได้
4. เปิดหน้า `firebase-toggle.html` แล้วกด **เปิดใช้ Firebase**
5. เข้า `admin.html` แล้วเลือก **เข้าสู่ระบบด้วย Google**
6. สำหรับบัญชีที่ยังไม่มีสิทธิ์ หน้าเว็บจะแสดง UID ให้คัดลอก
7. ใน Realtime Database → **Data** เพิ่ม `adminUids/<UID>` ด้วยค่า boolean `true`
   - ใช้ boolean จริง ไม่ใช่ข้อความ `"true"`
   - เพิ่มเฉพาะ UID ของบัญชีที่เชื่อถือ
8. โหลดหน้า admin ใหม่ แล้วลงชื่อเข้าใช้ด้วยบัญชี Google ที่อนุญาต

---

## 6. เปิดใช้งาน Firebase Mode

เมื่อตั้งค่า Firebase เรียบร้อยแล้ว คุณสามารถเปิดใช้งานได้ 2 วิธี:

### วิธีที่ 1: เปิดใช้งานผ่านหน้า Settings (แนะนำ)
- ไปที่หน้า `firebase-toggle.html`
- คลิกปุ่ม "🔥 เปิดใช้ Firebase (Real-time)"

### วิธีที่ 2: เปิดใช้งานผ่าน Console
1. เปิดหน้าเว็บในเบราว์เซอร์
2. เปิด Developer Console (กด F12)
3. พิมพ์คำสั่งนี้:

```javascript
localStorage.setItem('useFirebase', 'true');
location.reload();
```

---

## 7. ทดสอบการทำงาน

### การทดสอบ Real-time Sync

1. **เปิด 2 หน้าต่างของเบราว์เซอร์** (หรือ 2 เบราว์เซอร์)
2. **เปิดใช้งาน Firebase mode** ในทั้ง 2 หน้าต่าง (ดูวิธีที่ 1 ด้านบน)
3. **หน้าต่างที่ 1**: ลงชื่อเข้าใช้ด้วย Google ที่ได้รับสิทธิ์ แล้วไปหน้า `admin.html` เพื่อเพิ่มสินค้า
4. **หน้าต่างที่ 2**: เปิดหน้า `order-list.html` ของลูกค้านั้น
5. **ตรวจสอบ**: หน้าต่างที่ 2 ควรเห็นสินค้าใหม่แบบทันทีโดยไม่ต้อง refresh!

### การตรวจสอบข้อมูลใน Firebase
1. ไปที่ Firebase Console → Realtime Database
2. คุณควรเห็นโครงสร้างข้อมูลแบบนี้:

```
orders/
  ├── ชื่อลูกค้า1/
  │   ├── 0: { name, link, img, status }
  │   ├── 1: { name, link, img, status }
  │   └── ...
  └── ชื่อลูกค้า2/
      └── ...
      
deliveredOrders/
  └── ...
```

---

## 🛠️ Troubleshooting

### ปัญหา: "Firebase SDK ไม่พบ!"
**แก้ไข:** 
- ตรวจสอบว่าเพิ่ม Firebase SDK script tags ใน HTML แล้ว
- ตรวจสอบการเชื่อมต่ออินเทอร์เน็ต

### ปัญหา: "Permission denied"
**แก้ไข:**
- ตรวจสอบว่า Authentication เปิด Google provider แล้ว
- ตรวจสอบว่า UID ของบัญชีอยู่ใน `adminUids` และค่าที่ตั้งเป็น boolean `true`
- ตรวจสอบว่าได้ Publish กฎจาก `database.rules.json` แล้ว
- การอ่านข้อมูลยังเป็นสาธารณะ แต่การเขียนต้องลงชื่อเข้าใช้ด้วยบัญชีผู้ดูแล

### ปัญหา: ข้อมูลไม่ sync แบบ real-time
**แก้ไข:**
- ตรวจสอบว่าเปิดใช้งาน Firebase mode แล้ว (`localStorage.getItem('useFirebase') === 'true'`)
- ตรวจสอบ console สำหรับ error messages
- ตรวจสอบ Firebase config โดยเฉพาะ `databaseURL`

### ปัญหา: ข้อมูลหายไป
**แก้ไข:**
- ตรวจสอบว่าไม่ได้ลบข้อมูลใน Firebase Console
- ข้อมูลยังอยู่ใน localStorage ถ้ายังไม่เปิด Firebase mode

---

## 📝 หมายเหตุสำคัญ

1. **Free Tier**: Firebase Realtime Database มี free tier ที่ให้:
   - 1 GB storage
   - 10 GB/month bandwidth
   - 100 concurrent connections

2. **Security**: ห้ามใช้ test mode หรือกฎที่ตั้ง `.write` เป็น `true`; เพิ่ม UID ผู้ดูแลผ่าน Firebase Console เท่านั้น

3. **Backup**: ตั้งค่าการ export/backup ใน Firebase Console แยกต่างหาก; การเก็บข้อมูลใน Cloud ไม่ได้เปิด scheduled backup ให้อัตโนมัติ

4. **Performance**: Real-time sync ทำงานได้ดีมาก แม้จะมีผู้ใช้หลายคนพร้อมกัน

---

## 🎉 เสร็จสิ้น!

ตอนนี้ระบบของคุณสามารถทำงานแบบเรียลไทม์ได้แล้ว! ทุกคนจะเห็นข้อมูลที่อัพเดทแบบทันทีโดยไม่ต้อง refresh หน้า

หากมีคำถามหรือพบปัญหากรุณาตรวจสอบส่วน Troubleshooting หรือดูเอกสารของ Firebase เพิ่มเติม

