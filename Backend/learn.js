const express=require("express");
const mongoose=require("mongoose")
const cors=require("cors")



const app=express()
app.use(cors())
app.use(express.json())


mongoose.connect("url").then(()=>console.log("success"))
.catch(err=>console.log(err)

)

const UserSchema=new mongoose.Schema({
    name:String,
    email:String
});

const user=mongoose.model("User",UserSchema)


app.post('/create',async(req,res)=>{
    const user=await user.create(req.body)
    res.json(user)
})


app.get('/users',async(req,res)=>{
    const all_users=await user.find();
    res.json(all_users)
});


app.post('/update/:id',async(req,res)=>{
    const edit=await user.findByIdAndUpdate(
        req,params.id,
        req.body,
        {new:true}
    );
    res.json(edit)
})


app.delete('/delete/:id',async(req,res)=>{
    await user.findByIdAndDelete(
        req.params.id
    )
    res.json("user Deleted")
})


app.listen(5000,()=>{
    console.log("Server is running on port 5000")
})