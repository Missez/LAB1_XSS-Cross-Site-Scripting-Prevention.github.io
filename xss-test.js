// ฟังก์ชันสำหรับทดสอบ XSS Demo แบบ Interactive
function runXSSDemo() {
    const demoContainer = document.createElement('div');
    demoContainer.id = 'xss-demo';
    demoContainer.innerHTML = `
        <div style="background: #fff3cd; padding: 20px; margin: 20px 0; border-radius: 8px; border-left: 4px solid #ffc107;">
            <h4>🎯 XSS Demo - ทดสอบการป้องกัน</h4>
            <p>ลองใส่ XSS payload ต่อไปนี้ในช่องความคิดเห็น:</p>
            <div style="background: #f8f9fa; padding: 10px; border-radius: 4px; margin: 10px 0;">
                <code>&lt;script&gt;alert('XSS Attack!')&lt;/script&gt;</code>
            </div>
            <p>หรือลอง:</p>
            <div style="background: #f8f9fa; padding: 10px; border-radius: 4px; margin: 10px 0;">
                <code>&lt;img src=x onerror=alert('XSS')&gt;</code>
            </div>
            <p><strong>ผลลัพธ์ที่คาดหวัง:</strong> ข้อความจะถูกแสดงเป็น text ธรรมดา ไม่มีการ execute script</p>
            <button onclick="closeXSSDemo()" style="background: #6c757d; color: white; border: none; padding: 8px 16px; border-radius: 4px; cursor: pointer;">
                ปิด Demo
            </button>
        </div>
    `;
    
    // เพิ่ม demo container ไว้ด้านบนของ comments container
    const commentsContainer = document.getElementById('comments-container');
    commentsContainer.parentNode.insertBefore(demoContainer, commentsContainer);
}

// ฟังก์ชันสำหรับปิด XSS Demo
function closeXSSDemo() {
    const demoContainer = document.getElementById('xss-demo');
    if (demoContainer) {
        demoContainer.remove();
    }
}

// ฟังก์ชันสำหรับแสดงปุ่มทดสอบ XSS
function showXSSTestButton() {
    const testButton = document.createElement('div');
    testButton.style.cssText = 'text-align: center; margin: 20px 0;';
    testButton.innerHTML = `
        <button onclick="runXSSDemo()" style="background: #28a745; color: white; border: none; padding: 12px 24px; border-radius: 6px; cursor: pointer; font-size: 16px; font-weight: bold;">
            🧪 ทดสอบการป้องกัน XSS
        </button>
    `;
    
    // เพิ่มปุ่มไว้ด้านบนของ comments container
    const commentsContainer = document.getElementById('comments-container');
    commentsContainer.parentNode.insertBefore(testButton, commentsContainer);
}

// เรียกใช้เมื่อโหลดหน้าเว็บ
document.addEventListener('DOMContentLoaded', function() {
    // แสดงปุ่มทดสอบ XSS
    showXSSTestButton();
    
    // แสดงข้อความแนะนำ
    const infoContainer = document.createElement('div');
    infoContainer.style.cssText = 'background: #e7f3ff; padding: 15px; margin: 20px 0; border-radius: 8px; border-left: 4px solid #007bff;';
    infoContainer.innerHTML = `
        <h4>🛡️ ระบบป้องกัน XSS</h4>
        <p><strong>วิธีการป้องกัน:</strong></p>
        <ul>
            <li>ใช้ <code>escapeHtml()</code> function เพื่อ escape HTML characters</li>
            <li>ใช้ <code>textContent</code> แทน <code>innerHTML</code></li>
            <li>ตรวจสอบและ sanitize ข้อมูลก่อนแสดงผล</li>
        </ul>
    `;
    
    // เพิ่มข้อความแนะนำไว้ด้านบนของ comments container
    const commentsContainer = document.getElementById('comments-container');
    commentsContainer.parentNode.insertBefore(infoContainer, commentsContainer);
});