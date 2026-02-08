const express =require('express')
const { default: mongoose } = require('mongoose')
const app=express()
const ShortUrl=require('./models/shortUrl')

mongoose.connect('mongodb://localhost:27017/urlShortener');

app.use(express.urlencoded({
    extended:false
}))
app.set('view engine','ejs')
app.get('/',async (req,res)=>{
    
   const shortUrls=await ShortUrl.find()
res.render('index',{shortUrls:shortUrls})


})
app.post('/shortUrls',async(req,res)=>{
 await ShortUrl.create({
    full:req.body.fullurl
    

})
res.redirect('/')

})
app.listen(process.env.PORT || 5000,()=>{
    console.log("hi");
});
