// import express from "express";
// import mongoose from "mongoose";
// import { userRoutes } from "./routes/userRoutes.js";

// const app = express();
// const port = 3000;

// app.use(express.json());

// // -------------- Define Mongoose Server ----------------

// mongoose.connect("mongodb://127.0.0.1:27017/Auth-System")
//     .then(() => {
//         console.log("DB connected!");
//     })
//     .catch((err) => {
//         console.log(err);
//     });

// // -------------- Routes ----------------

// app.get("/", (req, res) => {
//     res.send("Auth System :)");
// });

// // -------------- User Routes ----------------

// app.use('/api' , userRoutes)

// // -------------- Server Listner ----------------

// app.listen(port, () => {
//   console.log(`Server Running On Port: ${port}`);
// });

// --------------------------------------------------------

import express from "express";
import mongoose from "mongoose";
import { userRoutes } from "./routes/userRoutes.js";

const app = express();
const port = 3000;
export const SECRET_KEY = "wRj7h9gxYjNGAHQeSQsmGOlZZlpKhAXLuiLckCHWgDQ";

app.use(express.json());

// -------------- Define Mongoose Server ----------------

mongoose.connect("mongodb://127.0.0.1:27017/Auth-System")
    .then(() => {
        console.log("DB connected!");
    })
    .catch((err) => {
        console.log(err);
    });

// -------------- Routes ----------------

app.get("/", (req, res) => {
    res.send("Auth System :)");
});

// -------------- User Routes ----------------

app.use('/api' , userRoutes)

// -------------- Server Listner ----------------

app.listen(port, () => {
  console.log(`Server Running On Port: ${port}`);
});


// app.listen(port, () => {
//     console.log(`Server Running On Port: ${port}`);
// });