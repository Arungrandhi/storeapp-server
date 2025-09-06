require("./db")
const express = require("express")
const app = express()
const cors = require("cors");
const Enquiry = require("./model/EnquiryModel")
const flashitems = require("./model/FlashItemsModel")
const Order = require("./model/OrdersModel")
const AcceptedOrder = require("./model/AcceptedOrderModel")

app.use(cors());
app.use(express.json())

app.post('/enquiries', async (req,res)=>{
    const enquiry = new Enquiry(req.body)
    const result = await enquiry.save()
    res.send(result)
})

app.get('/enquiries', async (req,res)=>{
    const enquiries = await Enquiry.find()
    if (enquiries.length > 0){
        res.send(enquiries)
    }
    else{
        res.send("No Enquiries Found")
    }
})

app.get('/enquiries/:_id', async (req,res) => {
    const _id = req.params._id;
    const enquiry = await Enquiry.findOne({_id: _id})
    res.send(enquiry)
})

app.delete('/enquiries/:_id', async (req,res) => {
    const _id = req.params._id;
    const enquiry = await Enquiry.deleteOne({_id : _id})
    res.send(enquiry)  
})

app.put('/enquiries/:_id', async(req,res) =>{
    const _id = req.params._id;
    const enquiry = await Enquiry.updateOne({_id : _id},{$set: req.body})
    res.send(enquiry)
})


app.post('/flashitems', async (req,res)=>{
    const items = new flashitems(req.body)
    const result = await items.save()
    res.send(result)
})

app.get('/flashitems', async (req,res)=>{
    const items = await flashitems.find()
    if (items.length > 0){
        res.send(items)
    }
    else{
        res.send("No Enquiries Found")
    }
})
app.get('/flashitems/:_id', async (req,res) => {
    const _id = req.params._id;
    const item = await flashitems.findOne({_id: _id})
    res.send(item)
})
app.delete('/flashitems/:_id', async (req,res) => {
    const _id = req.params._id;
    const item = await flashitems.deleteOne({_id : _id})
    res.send(item)  
})
app.put('/flashitems/:_id', async(req,res) =>{
    const _id = req.params._id;
    const items = await flashitems.updateOne({_id : _id},{$set: req.body})
    res.send(items)
})


// ✅ Create order
app.post('/orders', async (req, res) => {
    try {
        const order = new Order(req.body);
        const result = await order.save();
        res.send(result);
    } catch (err) {
        res.status(500).send(err);
    }
});

// ✅ Get all orders
app.get('/orders', async (req, res) => {
    try {
        const orders = await Order.find();
        if (orders.length > 0) {
            res.send(orders);
        } else {
            res.send("No Orders Found");
        }
    } catch (err) {
        res.status(500).send(err);
    }
});

// ✅ Get one order by _id
app.get('/orders/:_id', async (req, res) => {
    try {
        const _id = req.params._id;
        const order = await Order.findOne({ _id: _id });
        res.send(order);
    } catch (err) {
        res.status(500).send(err);
    }
});

// ✅ Delete order
app.delete('/orders/:_id', async (req, res) => {
    try {
        const _id = req.params._id;
        const result = await Order.deleteOne({ _id: _id });
        res.send(result);
    } catch (err) {
        res.status(500).send(err);
    }
});

// ✅ Update order (status or other fields)
app.put('/orders/:_id', async (req, res) => {
    try {
        const _id = req.params._id;
        const result = await Order.updateOne(
            { _id: _id },
            { $set: req.body }
        );
        res.send(result);
    } catch (err) {
        res.status(500).send(err);
    }
});



// Routes
app.post("/accepted", async (req, res) => {
  try {
    const accepted = new AcceptedOrder(req.body);
    const result = await accepted.save();
    res.send(result);
  } catch (err) {
    res.status(400).send(err);
  }
});

app.get("/accepted", async (req, res) => {
  const accepted = await AcceptedOrder.find();
  res.send(accepted);
});

app.listen(5000,() => console.log('API STARTED') )