# AutoGT Pro

โปรเจกต์ UI ใหม่สำหรับ AutoGT Pro

## Run แบบ Watch

```bat
cd /d "C:\Users\Blue\Documents\AutoGT Pro"
npm run dev
```

จากนั้นเปิด:

```text
http://127.0.0.1:8788
```

เมื่อแก้ `index.html`, `styles.css`, หรือ `app.js` หน้าเว็บจะ reload อัตโนมัติผ่าน dev server ใน `server.js`

## Extension

โหลด extension จากโฟลเดอร์:

```text
C:\Users\Blue\Documents\AutoGT Pro\extension
```

ขั้นตอน:

1. เปิด `chrome://extensions/`
2. เปิด `Developer mode`
3. กด `Load unpacked`
4. เลือกโฟลเดอร์ `extension`

Extension ใช้สำหรับจับข้อมูลจาก Browser เช่น cookies, active tab, page context, localStorage และ sessionStorage แล้วส่งให้ local app ผ่าน:

```text
POST http://127.0.0.1:8788/api/browser-capture
```

ข้อมูลล่าสุดจะถูกบันทึกไว้ที่:

```text
runtime/browser-capture-latest.json
```
