import express from 'express'
import cors from 'cors'

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

let payments = [
    { "id": 1, "amount": 500, "description": "Payment for invoice #123", "date": "2025-12-23" },
    { "id": 2, "amount": 1200, "description": "Subscription fee", "date": "2025-12-22" }
];

app.get('/api/payments', (req, res) => {
    res.json(payments);
})

app.post('/api/payments', (req, res) => {
    const { amount, description, date } = req.body;

    if(!amount || !description || !date) {
        return res.status(400).json({error: 'All fields required'});
    }

    const newPayment = {
        id: Date.now(),
        amount: Number(amount),
        description: description.trim(),
        date,
    }
    
    payments.push(newPayment);
    res.status(201).json(newPayment);
});

app.patch('/api/payments/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { amount, description } = req.body;

    const paymentIndex = payments.findIndex(p => p.id === id);

    if(paymentIndex === -1){
        return res.status(404).json({error: "Payment not found"});
    }

    if (amount !== undefined){
        payments[paymentIndex].amount = Number(amount);
    }

    if (description !== undefined){
        payments[paymentIndex].description = description;
    }
    
    res.json(payments[paymentIndex]);
})

app.delete('/api/payments/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const paymentIndex = payments.findIndex(p => p.id === id);

    if(paymentIndex === -1){
        return res.status(404).json({error: "Payment not found"});
    }

    payments.splice(paymentIndex, 1);
    res.status(204).send();
})

app.listen(PORT, () => {
    console.log("Server is started on port", PORT);
})