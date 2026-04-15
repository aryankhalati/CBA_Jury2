const express = require('express');
const app = express();
const PORT = 3000;

app.get('/sum', (req, res) => {
    const a = parseFloat(req.query.a);
    const b = parseFloat(req.query.b);
    
    if (isNaN(a) || isNaN(b)) {
        return res.status(400).json({ error: "Provide valid numbers a and b" });
    }
    
    console.log(`Calculating: ${a} + ${b}`);
    res.json({ sum: a + b });
});

app.listen(PORT, () => console.log(`Sum service running on port ${PORT}`));