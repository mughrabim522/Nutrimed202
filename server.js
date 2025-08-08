const express = require('express');
const fs = require('fs');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ملف تخزين الطلبات
const FILE_PATH = './requests.json';

// قراءة الطلبات
const readRequests = () => {
  if (!fs.existsSync(FILE_PATH)) return [];
  return JSON.parse(fs.readFileSync(FILE_PATH));
};

// كتابة الطلبات
const writeRequests = (data) => {
  fs.writeFileSync(FILE_PATH, JSON.stringify(data, null, 2));
};

// جلب الطلبات
app.get('/requests', (req, res) => {
  res.json(readRequests());
});

// إضافة طلب جديد
app.post('/requests', (req, res) => {
  const { name, email, course } = req.body;
  if (!name || !email || !course) {
    return res.status(400).json({ error: 'جميع الحقول مطلوبة' });
  }
  const requests = readRequests();
  const newRequest = { id: Date.now().toString(), name, email, course };
  requests.push(newRequest);
  writeRequests(requests);
  res.json({ message: 'تم إرسال الطلب بنجاح', request: newRequest });
});

// تشغيل السيرفر
app.listen(5000, () => console.log('🚀 API يعمل على http://localhost:5000'));
