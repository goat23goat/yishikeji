# 邮箱收不到报名信息的解决方案

经过检查代码，我发现了以下几个问题导致邮箱收不到报名信息：

## 问题分析

1. **EmailJS配置不完整**：在`send-email.js`文件中，使用了占位符（`YOUR_PUBLIC_KEY`、`YOUR_SERVICE_ID`、`YOUR_TEMPLATE_ID`），需要替换为实际的EmailJS账户信息。

2. **脚本未正确引入**：在`contact.html`文件中，没有引入EmailJS库和`send-email.js`文件。

3. **表单提交未调用发送函数**：`contact.html`中的表单提交事件处理函数只是模拟提交，没有实际调用`send-email.js`中的`sendEmail`函数。

## 解决方案

### 步骤1：注册EmailJS账号并获取配置信息

1. 访问<mcurl name="EmailJS官网" url="https://www.emailjs.com/"></mcurl>注册一个账号
2. 创建一个Email Service，并获取`serviceId`
3. 创建一个Email Template，并获取`templateId`
4. 获取您的`publicKey`

### 步骤2：修改send-email.js文件

更新<mcfile name="send-email.js" path="c:\Users\LEGION\Desktop\研学网站\send-email.js"></mcfile>文件中的配置信息：

```javascript
function initEmailJS() {
    emailjs.init({
        publicKey: '您的publicKey',
        serviceId: '您的serviceId',
        templateId: '您的templateId',
    });
}
```

### 步骤3：在contact.html中引入脚本

在<mcfile name="contact.html" path="c:\Users\LEGION\Desktop\研学网站\contact.html"></mcfile>的`<head>`部分添加以下代码：

```html
<script src="https://cdn.jsdelivr.net/npm/emailjs-com@3/dist/email.min.js"></script>
<script src="send-email.js"></script>
```

### 步骤4：修改表单提交事件处理函数

替换`contact.html`中的表单提交事件处理代码：

```javascript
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
```

### 步骤5：测试表单提交

完成上述修改后，重新加载网站，填写并提交表单，检查指定邮箱是否收到邮件。

## 额外提示

- 确保您的EmailJS账户已经验证了发送邮件的邮箱地址
- 检查垃圾邮件文件夹，邮件可能被误分类
- 如果问题仍然存在，请查看浏览器控制台的错误信息