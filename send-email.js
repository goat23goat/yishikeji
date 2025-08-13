// 表单提交处理脚本
// 注意：此脚本需要在浏览器环境中运行，或配合后端服务器使用

// 配置EmailJS
function initEmailJS() {
    // 实际项目中，您需要注册EmailJS账号并获取以下信息
    // 这里仅为示例，实际使用时请替换为您自己的配置
    emailjs.init({
        publicKey: 'YOUR_PUBLIC_KEY',
        serviceId: 'YOUR_SERVICE_ID',
        templateId: 'YOUR_TEMPLATE_ID',
    });
}

// 发送邮件函数
async function sendEmail(formData) {
    try {
        // 准备邮件数据
        const emailData = {
            to_email: '3130702618@qq.com', // 接收邮件的邮箱
            from_name: formData.name,
            company: formData.company,
            position: formData.position,
            phone: formData.phone,
            email: formData.email,
            course: formData.course === 'workshop' ? '精益生产实战工作坊' : formData.course === 'study_tour' ? '日本精益匠心研学' : '两者都感兴趣',
            message: formData.message || '无'
        };

        // 发送邮件
        const result = await emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', emailData);
        console.log('邮件发送成功:', result);
        return true;
    } catch (error) {
        console.error('邮件发送失败:', error);
        return false;
    }
}

// 如果在浏览器环境中运行
if (typeof window !== 'undefined') {
    // 等待DOM加载完成
    document.addEventListener('DOMContentLoaded', function() {
        // 初始化EmailJS
        initEmailJS();

        // 获取表单元素
        const contactForm = document.getElementById('contactForm');

        // 表单提交事件处理
        contactForm.addEventListener('submit', async function(event) {
            event.preventDefault();

            // 收集表单数据
            const formData = new FormData(contactForm);
            const formValues = Object.fromEntries(formData.entries());

            // 发送邮件
            const success = await sendEmail(formValues);

            // 显示结果
            if (success) {
                // 显示成功模态框
                document.getElementById('successModal').classList.remove('hidden');
                // 清空表单
                contactForm.reset();
            } else {
                alert('提交失败，请稍后再试');
            }
        });
    });
}

// 导出函数供其他模块使用
if (typeof module !== 'undefined') {
    module.exports = {
        sendEmail
    };
}

/*
使用说明：
1. 注册EmailJS账号: https://www.emailjs.com/
2. 创建一个Email Service，并获取serviceId
3. 创建一个Email Template，并获取templateId
4. 获取您的publicKey
5. 将上述信息替换到脚本中的相应位置
6. 在contact.html中引入此脚本和EmailJS库

在contact.html的<head>部分添加:
<script src="https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js"></script>
<script src="send-email.js"></script>
*/