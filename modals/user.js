const mongoose = require('mongoose');
const { productSchema } = require('./product');

const userSchema = mongoose.Schema({
    name: {
         required:true,
         type:String,
         trim:true
    },
    email:{
      required:true,
      type:String,
      trim:true,
      validate:{
         validator:(value)=>{
            const re = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
            return value.match(re);
         },
         message:  'please enter the correct email',
      }
    },
    password: {
       required:true,
       type:String,
       validator:(value)=>{
            return value.length>6;
         },
         message:  'please enter the long password',
    },
    address: {
        type:String,
        default:'',
    },
    type:{
       type:String,
       default:'user',
    },
    cart:[
    
      {
         product: productSchema,
         quantity: {
         type: Number,
         required: true,
      },
      }

    ]
})
const User = mongoose.model('User',userSchema);
module.exports = User;