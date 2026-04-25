const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3000;

let cats = [
  { id: 1, name: "Мурзик" },
  { id: 2, name: "Барсик" },
  { id: 3, name: "Пушок" }
];

app.get('/', (req, res) => res.send('✅ API работает! Перейди на /cats'));

app.get('/cats', (req, res) => res.json(cats));

app.post('/cats', (req, res) => {
  const { name } = req.body;
  if (!name) return res.status(400).json({ error: "Имя обязательно" });
  const cat = { id: Date.now(), name };
  cats.push(cat);
  res.json(cat);
});

app.listen(PORT, () => console.log('Сервер запущен на порту ' + PORT));
