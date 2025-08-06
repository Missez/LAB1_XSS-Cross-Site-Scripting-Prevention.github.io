## 🧪 การทดสอบการป้องกัน XSS

### วิธีที่ 1: ใช้ Console Browser
1. เปิดไฟล์ `index.html` ในเบราว์เซอร์
2. กด F12 เพื่อเปิด Developer Tools
3. ไปที่แท็บ Console
4. รันคำสั่งต่อไปนี้:

```

### วิธีที่ 2: ทดสอบด้วยตนเอง
ลองใส่ XSS payload ต่อไปนี้ในช่องความคิดเห็น:

#### 1. Script Tag Attack
```
<script>alert('XSS Attack!')</script>
```

#### 2. Image Tag Attack
```
<img src=x onerror=alert('XSS')>
```

#### 3. Event Handler Attack
```
<div onmouseover=alert('XSS')>Hover me</div>
```

#### 4. JavaScript Protocol Attack
```
javascript:alert('XSS')
```

#### 5. Iframe Attack
```
<iframe src='javascript:alert("XSS")'></iframe>
```

## ⚠️ หมายเหตุ

- ระบบนี้เป็นเพียงตัวอย่างสำหรับการเรียนรู้
- ไม่ควรใช้ในระบบจริงโดยไม่มีการปรับปรุงเพิ่มเติม
- ควรทดสอบกับ XSS payload อื่นๆ เพิ่มเติม
- ระบบจริงควรใช้ Content Security Policy (CSP) เพิ่มเติม 