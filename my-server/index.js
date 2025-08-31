const express = require('express')
const cors = require('cors')
const path = require('path')
const fs = require('fs')
const {v4: uuid } = require('uuid')  // generating random unique IDs

const PORT = 8000
const app = express()

app.use(express.json())
app.use(cors())

// mock data to test that <li> elements were rendering properly while building
const testData = [
    { id: 1, count: 'hello world' },
    { id: 2, count: 'test' }
]

const passengerCountTotal = []

// GET
app.get('/api/data', (req, res) => {
    console.log('GET route hit!')
    res.json(passengerCountTotal) 
})

// POST
app.post('/api/passenger', (req, res) => {
    const { count } = req.body
    const generatedId = uuid()

    const logPath = path.join(__dirname, '/passengers.log')
    const logEntry = `${new Date().toISOString()}: ${count}\n`
    fs.appendFileSync(logPath, logEntry)

    const updatedPassengerCount = {  // no `success: true` b/c it's only needed for the if statement on line 39 @App.jsx
        id: generatedId, 
        received: count 
    }

    passengerCountTotal.push(updatedPassengerCount)
    res.json({ success: true, ...updatedPassengerCount })  // success here and previous props spread to new object for response
})

// SERVER
app.listen(PORT, () => {
    console.log(`Server running on http://localhost${PORT}`)
})