const mongoose = require("mongoose")

const EmployeeSchema = new mongoose.Schema({

name:{
type:String,
required:true
},

email:{
type:String,
required:true
},

department:{
type:String
},

position:{
type:String
},

salary:{
type:Number
},

status:{
type:String,
default:"Active"
}

})

module.exports = mongoose.model("Employee",EmployeeSchema)