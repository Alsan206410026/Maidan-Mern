const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const dotenv = require("dotenv");
const cookieParser = require("cookie-parser");
const cron = require("node-cron");

//run config for first when server starts
dotenv.config();

//database connection import
const connectDB = require("./config/db");
const sessionMiddleware = require("./middleware/sessionmiddleware");

const updatetournamentstatus = require("./jobs/updatetournamentstatus.job.js");
const pendingremove = require("./jobs/pendingremove.js");




//connect with database
connectDB();

// Create Express app
const app = express();


// Cron Job Function Definition
const startTournamentCron = () => {

    // Runs every day at midnight (00:00)
    cron.schedule("0 0 * * *", async () => {

        console.log("[CRON] Running scheduled tournament date check...");

        await updatetournamentstatus();

    });


    console.log("Tournament status cron job initialized.");

};



// Cron Job for Pending Booking Cleanup
cron.schedule("*/3 * * * *", async () => {

    console.log("[CRON] Running scheduled pending booking cleanup...");

    await pendingremove();

});



// Execute cron initialization
updatetournamentstatus();

startTournamentCron();



// Middleware
app.use(bodyParser.json());

app.use(cookieParser());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));


app.use(
    cors({
        origin: [
            "http://localhost:5180"
        ],
        credentials: true,
    })
);


app.use(sessionMiddleware);



// Routes

app.get("/", (req, res) => {

    res.send("API Running...");

});


app.use("/api/auth", require("./routes/authRoutes"));

app.use("/api/user", require("./routes/userRoutes"));

app.use("/api/venue", require("./routes/venueRoutes"));

app.use("/api/venuecategory", require("./routes/venueCategoryRoutes"));

app.use("/api/tournament", require("./routes/tournamentRoutes"));

app.use("/api/booking", require("./routes/bookingRoutes"));

app.use("/api/timeslot", require("./routes/timeSlotRoutes"));

app.use("/api/esewa", require("./routes/esewaRoutes"));


// Create HTTP server
const PORT = process.env.PORT || 5001;




// Start Server
app.listen(PORT, () => {

    console.log(`Server running on ${PORT}`);

});