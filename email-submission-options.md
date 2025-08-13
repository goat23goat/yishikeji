# 表单提交到邮箱的多种解决方案

除了之前提到的EmailJS方案，以下是几种可以让注册信息发送到您邮箱的替代方法：

## 方案1：使用Node.js + Nodemailer

这是一个纯后端解决方案，适合有一定后端开发经验的用户。

### 实现步骤：

1. **安装Node.js和npm**（如果尚未安装）
2. **创建后端项目**：
   ```bash
   mkdir backend
   cd backend
   npm init -y
   npm install express cors nodemailer body-parser
   ```
3. **创建服务器文件**（server.js）：
   ```javascript
   const express = require('express');
   const cors = require('cors');
   const nodemailer = require('nodemailer');
   const bodyParser = require('body-parser');

   const app = express();
   app.use(cors());
   app.use(bodyParser.json());

   // 配置邮件传输器
   const transporter = nodemailer.createTransport({
     service: 'qq', // 使用QQ邮箱服务
     auth: {
       user: '您的QQ邮箱地址',
       pass: '您的QQ邮箱授权码' // 不是QQ密码，需要在邮箱设置中获取
     }
   });

   // 处理表单提交路由
   app.post('/send-email', (req, res) => {
     const { name, company, position, phone, email, course, message } = req.body;

     const mailOptions = {
       from: '您的QQ邮箱地址',
       to: '3130702618@qq.com',
       subject: '新的报名信息',
       text: `
         姓名: ${name}
         公司: ${company}
         职位: ${position}
         电话: ${phone}
         邮箱: ${email}
         感兴趣的课程: ${course}
         留言: ${message}
       `
     };

     transporter.sendMail(mailOptions, (error, info) => {
       if (error) {
         console.error(error);
         res.status(500).send('发送失败');
       } else {
         console.log('邮件已发送: ' + info.response);
         res.status(200).send('发送成功');
       }
     });
   });

   // 启动服务器
   const PORT = process.env.PORT || 3000;
   app.listen(PORT, () => {
     console.log(`服务器运行在端口 ${PORT}`);
   });
   ```
4. **修改前端表单提交代码**：
   ```javascript
   contactForm.addEventListener('submit', async function(event) {
     event.preventDefault();

     // 收集表单数据
     const formData = new FormData(contactForm);
     const formValues = Object.fromEntries(formData.entries());

     try {
       // 发送数据到后端
       const response = await fetch('http://localhost:3000/send-email', {
         method: 'POST',
         headers: {
           'Content-Type': 'application/json'
         },
         body: JSON.stringify(formValues)
       });

       if (response.ok) {
         // 显示成功模态框
         document.getElementById('successModal').classList.remove('hidden');
         // 清空表单
         contactForm.reset();
       } else {
         alert('提交失败，请稍后再试');
       }
     } catch (error) {
       console.error('错误:', error);
       alert('提交失败，请稍后再试');
     }
   });
   ```
5. **启动后端服务器**：
   ```bash
   node server.js
   ```

## 方案2：使用Formspree

Formspree是一个简单的表单提交服务，无需编写后端代码。

### 实现步骤：

1. **访问<mcurl name="Formspree官网" url="https://formspree.io/"></mcurl>注册一个账号**
2. **创建一个新表单**，并将接收邮箱设置为`3130702618@qq.com`
3. **获取表单的action URL**
4. **修改contact.html中的表单代码**：
   ```html
   <form id="contactForm" action="https://formspree.io/f/你的表单ID" method="POST" class="space-y-4">
     <!-- 保留原有的表单字段 -->
     <input type="text" name="name" placeholder="姓名" required class="form-input w-full px-4 py-2 border rounded-lg">
     <input type="text" name="company" placeholder="公司名称" required class="form-input w-full px-4 py-2 border rounded-lg">
     <input type="text" name="position" placeholder="职位" required class="form-input w-full px-4 py-2 border rounded-lg">
     <input type="tel" name="phone" placeholder="手机号码" required class="form-input w-full px-4 py-2 border rounded-lg">
     <input type="email" name="email" placeholder="电子邮箱" required class="form-input w-full px-4 py-2 border rounded-lg">
     <select name="course" required class="form-input w-full px-4 py-2 border rounded-lg">
       <option value="">请选择感兴趣的课程</option>
       <option value="workshop">精益生产实战工作坊</option>
       <option value="study_tour">日本精益匠心研学</option>
       <option value="both">两者都感兴趣</option>
     </select>
     <textarea name="message" rows="4" placeholder="留言（选填）" class="form-input w-full px-4 py-2 border rounded-lg"></textarea>
     <button type="submit" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-all">提交</button>
   </form>
   ```
5. **添加表单提交成功处理**（可选）：
   ```javascript
   // 在contact.html的script部分添加
   document.getElementById('contactForm').addEventListener('submit', function(event) {
     event.preventDefault();

     const form = event.target;
     const formData = new FormData(form);

     fetch(form.action, {
       method: form.method,
       body: formData,
       headers: {
         'Accept': 'application/json'
       }
     }).then(response => {
       if (response.ok) {
         // 显示成功模态框
         document.getElementById('successModal').classList.remove('hidden');
         // 清空表单
         form.reset();
       } else {
         alert('提交失败，请稍后再试');
       }
     }).catch(error => {
       console.error('错误:', error);
       alert('提交失败，请稍后再试');
     });
   });
   ```

## 方案3：使用Google Forms

如果您有Google账号，可以使用Google Forms创建表单并接收邮件通知。

### 实现步骤：

1. **访问<mcurl name="Google Forms" url="https://forms.google.com/"></mcurl>并登录您的Google账号**
2. **创建一个新表单**，添加所需的字段（姓名、公司、职位等）
3. **点击右上角的"设置"图标**，选择"收集电子邮件地址"（可选）
4. **点击"回复"标签**，然后点击"添加通知规则"
5. **设置通知规则**，选择"表单提交时"和"发送至您的邮箱地址"
6. **获取表单的分享链接**，或者**嵌入代码**并添加到您的网站中

## 方案比较

| 方案 | 优点 | 缺点 |
|------|------|------|
| EmailJS | 配置简单，前端即可实现 | 需要注册账号，有免费额度限制 |
| Node.js + Nodemailer | 完全控制，无发送限制 | 需要后端开发经验，服务器维护 |
| Formspree | 无需后端代码，配置简单 | 有免费额度限制，高级功能需付费 |
| Google Forms | 完全免费，功能丰富 | 表单样式定制有限，依赖Google账号 |

## 推荐选择

- 如果您没有后端开发经验，推荐使用**Formspree**或**EmailJS**
- 如果您需要完全控制且有后端开发经验，推荐使用**Node.js + Nodemailer**
- 如果您已经有Google账号且对表单样式要求不高，推荐使用**Google Forms**

根据您的需求，我建议优先尝试Formspree方案，因为它配置简单且无需编写后端代码。