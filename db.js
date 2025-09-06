const mongoose = require("mongoose")

const dburl = 'mongodb+srv://arun02010602:arun123@cluster0.lgqnyts.mongodb.net/storeapp?retryWrites=true&w=majority&appName=Cluster0'

mongoose.connect(dburl)
    .then(()=>{
        console.log("Database is Connected")
    })
    .catch((err)=>{console.log(err)})