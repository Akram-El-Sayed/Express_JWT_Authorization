const express = require('express')
const app = express()
const dotenv = require('dotenv')
const authRoutes = require('./routes/authRoutes')


dotenv.config()
const PORT = process.env.PORT ?? 3000

app.use(express.json())
app.use('/auth', authRoutes)




app.listen(PORT,function() {
    console.log(`server running on Port:${PORT}`)
    
})