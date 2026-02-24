const express=require('express');
const path = require("node:path");
const app=express();
const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date()
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date()
  }
];
// app.js
app.set("views", path.join(__dirname, "views"));

app.set('view engine','ejs')
app.get('/',(req,res)=>{
    res.render('index',{
        title:"Mini messageboard",
        messages:messages 
    })
})
app.get("/new",(req,res)=>{
    res.render("form");
})
app.use(express.urlencoded({ extended: true }));

app.post("/new",(req,res)=>{
    const messageText=req.body.messageText;
    const messageUser=req.body.messageUser;
    messages.push({ text: messageText, user: messageUser, added: new Date() });
    res.redirect("/")
})
app.get("/messages/:id",(req,res)=>{
    const index=req.params.id;
    const message=messages[index];
    res.render('message',{
        message:message
    })
})
app.listen(3000,()=>{
    console.log("listening")
;})