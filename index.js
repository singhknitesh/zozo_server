const express = require("express")
const app = express()
const mongoose = require('mongoose')

// print('hello  world')

const authRouter = require("./routes/auth");
const adminRouter = require("./routes/admin");
const productRouter = require("./routes/product");
const userRouter = require("./routes/user");
const username = encodeURIComponent('singhniteshlkow');
const password = encodeURIComponent('Gno406407@');
const db = `mongodb+srv://${username}:${password}@swiftcart.ulyw0lk.mongodb.net/?retryWrites=true&w=majority&appName=swiftCart`
const port = 3000;
// mongodb+srv://singhniteshlkow:<db_pass/word>@swiftcart.ulyw0lk.mongodb.net/?appName=swiftCart
app.use(express.json())
app.use(authRouter)
app.use(adminRouter)
app.use(productRouter)
app.use(userRouter)
//connection
mongoose.connect(db).then(()=>{
    console.log('connection done succesfully');
})
.catch((e)=>{
    console.log(e);
})

//creqating api
console.log("Hello world")
app.listen(port,"0.0.0.0",()=>{
    console.log(`connected at port ${port} hello`);
});