// ฟังก์ชันสำหรับป้องกัน XSS โดยการ escape HTML
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ฟังก์ชันสำหรับโหลดความคิดเห็นจาก localStorage
function loadComments() {
    const savedComments = localStorage.getItem('comments');
    return savedComments ? JSON.parse(savedComments) : [];
}

// ฟังก์ชันสำหรับบันทึกความคิดเห็นลง localStorage
function saveComments(comments) {
    localStorage.setItem('comments', JSON.stringify(comments));
}

// โหมดการแสดงผล: 'secure' หรือ 'vulnerable'
let displayMode = 'secure';

// ฟังก์ชันแสดงความคิดเห็นแบบปลอดภัย (Secure)
function displayCommentsSecure(comments) {
    const commentsContainer = document.getElementById('comments-container');
    commentsContainer.innerHTML = '';
    if (comments.length === 0) {
        commentsContainer.innerHTML = '<p class="no-comments">ยังไม่มีความคิดเห็น</p>';
        return;
    }
    comments.forEach((comment, index) => {
        const commentElement = document.createElement('div');
        commentElement.className = 'comment';
        const nameElement = document.createElement('strong');
        nameElement.textContent = escapeHtml(comment.name);
        const textElement = document.createElement('p');
        textElement.textContent = escapeHtml(comment.text);
        const timeElement = document.createElement('small');
        timeElement.textContent = new Date(comment.timestamp).toLocaleString('th-TH');
        timeElement.className = 'timestamp';
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'ลบ';
        deleteButton.className = 'delete-btn';
        deleteButton.onclick = () => deleteComment(index);
        commentElement.appendChild(deleteButton);
        commentElement.appendChild(nameElement);
        commentElement.appendChild(textElement);
        commentElement.appendChild(timeElement);
        commentsContainer.appendChild(commentElement);
    });
}

// ฟังก์ชันแสดงความคิดเห็นแบบไม่ปลอดภัย (Vulnerable)
function displayCommentsVulnerable(comments) {
    const commentsContainer = document.getElementById('comments-container');
    commentsContainer.innerHTML = '';
    if (comments.length === 0) {
        commentsContainer.innerHTML = '<p class="no-comments">ยังไม่มีความคิดเห็น</p>';
        return;
    }
    comments.forEach((comment, index) => {
        const commentElement = document.createElement('div');
        commentElement.className = 'comment';
        // เสี่ยง XSS: ใช้ innerHTML โดยตรง
        commentElement.innerHTML = `<button class='delete-btn' onclick='deleteComment(${index})'>ลบ</button> <strong>${comment.name}</strong><p>${comment.text}</p><small class='timestamp'>${new Date(comment.timestamp).toLocaleString('th-TH')}</small>`;
        commentsContainer.appendChild(commentElement);
    });
}

// ฟังก์ชันหลักสำหรับแสดงความคิดเห็นตามโหมด
function displayComments(comments) {
    if (displayMode === 'vulnerable') {
        displayCommentsVulnerable(comments);
    } else {
        displayCommentsSecure(comments);
    }
}

// ฟังก์ชันสำหรับลบความคิดเห็น
function deleteComment(index) {
    const comments = loadComments();
    comments.splice(index, 1);
    saveComments(comments);
    displayComments(comments);
}

// ฟังก์ชันสำหรับเพิ่มความคิดเห็นใหม่
function addComment(name, text) {
    const comments = loadComments();
    const newComment = {
        name: name.trim(),
        text: text.trim(),
        timestamp: new Date().toISOString()
    };
    comments.push(newComment);
    saveComments(comments);
    displayComments(comments);
}

// Event listener สำหรับฟอร์มและปุ่ม toggle

document.addEventListener('DOMContentLoaded', function() {
    // แสดงความคิดเห็นที่มีอยู่
    displayComments(loadComments());

    // จัดการการส่งฟอร์ม
    const commentForm = document.getElementById('comment-form');
    const nameInput = document.getElementById('name-input');
    const commentInput = document.getElementById('comment-input');

    commentForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = nameInput.value;
        const text = commentInput.value;
        if (!name.trim() || !text.trim()) {
            alert('กรุณากรอกชื่อและความคิดเห็น');
            return;
        }
        addComment(name, text);
        nameInput.value = '';
        commentInput.value = '';
        nameInput.focus();
    });

    // ปุ่ม toggle
    const vulnerableBtn = document.getElementById('vulnerable-btn');
    const secureBtn = document.getElementById('secure-btn');
    if (vulnerableBtn && secureBtn) {
        vulnerableBtn.addEventListener('click', function() {
            displayMode = 'vulnerable';
            vulnerableBtn.classList.add('active');
            secureBtn.classList.remove('active');
            displayComments(loadComments());
        });
        secureBtn.addEventListener('click', function() {
            displayMode = 'secure';
            secureBtn.classList.add('active');
            vulnerableBtn.classList.remove('active');
            displayComments(loadComments());
        });
    }
});