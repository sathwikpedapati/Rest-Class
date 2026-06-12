const express=require("express");
const app=express();
const port=8080;
const path=require("path");
const{v4:uuidv4}=require("uuid");
var methodOverride = require('method-override');
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.get("/posts",(req,res)=>{
    res.render("index.ejs",{posts})
    console.log(post.content);
});
app.get("/posts",(req,res)=>{

    let{username,content}=req.params;
    console.log(username);
    res.render("ne.ejs")
});
app.patch("/posts/:id",(req,res)=>{
    let{id}=req.params;
    let newcontent=req.body.content;
    console.log(newcontent);
    let post=posts.find((p) => id === p.id);
    post.content=newcontent;
    console.log(post);
    res.send("patch working");
})
app.post("/posts/new",(req,res)=>{
    let{id,username,content}=req.body;
    posts.push({id,username,content});
    res.redirect("/posts");
    res.send("post working");
});
app.get("/posts/:id/edit",(req,res)=>{
    let {id}=req.params;
    let post=posts.find((p) => id === p.id);
    res.render("edit.ejs",{post});
    console.log(post.id);
    res.redirect("/posts");
});
app.delete("/posts/:id",(req,res)=>{
    let {id}=req.params;
    posts=posts.filter((p) => id !== p.id);
    console.log(posts);
});
let posts=[
   {
        id:uuidv4(),
        username:"sathwik",
        content:"hello my name is sathwik"
    },
    {
        id:uuidv4(),
        username:"siddhu",
        content:"hello my name is siddhu"
    },
    {
        id:uuidv4(),
        username:"naveen",
        content:"hello my name is naveen"
    }
];
app.listen(port,()=>{
    console.log(" listening at 8080")
});