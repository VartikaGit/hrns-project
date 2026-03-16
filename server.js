const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

// routes
const employeeRoutes = require("./routes/employeeRoutes")

app.use("/api/employees", employeeRoutes)

// connect database
mongoose.connect("mongodb://127.0.0.1:27017/hrms")

.then(()=> console.log("MongoDB Connected"))

.catch(err => console.log(err))


app.get("/", (req,res)=>{
res.send("HRMS Backend Running")
})

app.listen(5000,()=>{
console.log("Server running on port 5000")
})