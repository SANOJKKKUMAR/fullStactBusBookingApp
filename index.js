const express = require("express");
const { Sequelize, DataTypes, where } = require("sequelize");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors()); // frontend connect karne ke liye

// Database connection
const sequelize = new Sequelize("busbooking", "root", "Sanoj@500r7", {
  host: "localhost",
  dialect: "mysql",
});

// Model define
const Booking = sequelize.define("Booking", {
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, unique: true },
  bus_no: { type: DataTypes.STRING, allowNull: false },
  seat_no: { type: DataTypes.INTEGER, allowNull: false },
});

// Sync database
(async () => {
  try {
    await sequelize.sync();
    console.log("Table created & connected!");
  } catch (err) {
    console.log("Error:", err);
  }
})();

// API Routes
app.post("/book", async (req, res) => {
  try {
    const { name, email, bus_no, seat_no } = req.body;
    const booking = await Booking.create({ name, email, bus_no, seat_no });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
app.put("/book/:id",async(req,res)=>{
  try{
    const id = req.params.id;
    const {seat_no} = req.body;
    const DB = await Booking.update(
      {seat_no :seat_no},
      {where :{id :id}},
    )
    res.send(DB);
  }
  catch(err){
    console.log("eror code in put section", err);
  }
})

app.delete("/book/:id", async (req, res) => {
  try {
    const dl = req.params.id;

    const result = await Booking.destroy({ // ❌ Not `.delete`, correct method is `.destroy()`
      where: { seat_no: dl } // Usually, we delete by primary key, better use id
    });

    if (result === 0) {
      return res.status(404).json({ message: "Seat not found" });
    }

    res.json({ message: "Deleted successfully", deletedCount: result });
  } catch (error) {
    console.log("Check delete code", error);
    res.status(500).json({ error: error.message });
  }
});


app.get("/bookings", async (req, res) => {
  const bookings = await Booking.findAll();
  res.json(bookings);
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
