const path = require("node:path");
const express = require("express");
const app = express();

//setup for ejs
app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.urlencoded({extended: true})); //must use for .post requests

//array for the navbar hyperlink <a></a> tags
const links = [
    {href: "/", text: "Home"},
    {href: "/new", text: "New Message"},
];

//mock data testing the functionality of the messages.ejs
const messages = [
    {
        text: "hi there!",
        user: "amando",
        added: new Date(),
    },
    {
        text: "hellow world",
        user: "charles",
        added: new Date(),
    }
];

//rendering from index.ejs the navbar, title and messages
app.get("/",(req,res)=>{
    res.render("index",{
        links: links,
        title: "Mini Message Board",
        messages: messages
    });
});

//rendering the form from form.ejs
app.get("/new",(req,res)=>{
    res.render("form");
});


//the .post request for a new message
app.post("/new",(req,res)=>{
    const text = req.body.text;
    const user = req.body.user;
    const dateAdded = new Date().toLocaleDateString();
    messages.push({text, user, dateAdded});
    res.redirect("/"); //after posting new messages redirects user to main page
});

app.get("/:index",(req,res)=>{
    const index = req.params.index;
    const message = messages[index];
    res.render("messages",{message}); 
});


//initializing server at port 3000
const port = 3000;

app.listen(port,(error)=>{
    if(error){
        throw error;
    }

    console.log(`App runs on port ${port}`);
    
})