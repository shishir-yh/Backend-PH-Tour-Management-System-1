/* eslint-disable no-console */
import { Server } from "http";
import mongoose from "mongoose";
import app from "./app";
import { error } from "console";
import { envVars } from "./app/config/env";


let server: Server;


const startServer = async () => {

  try {
    // we will check the out envVars is work or not:

    await mongoose.connect(envVars.DB_URL);
    console.log("the Database is connected well");

    server = app.listen(envVars.PORT, () => {
      console.log("Server is listening to the port")

    })
  } catch (error) {
    console.log("The error is ", error)
  }

};

startServer();

// handling the server error :

process.on("unhandledRejection", (err) => {
  console.log("unhandled Rejection detected ", err);
  // if the server is on the , first it closed the nodejs server then my enviroment
  if (server) {
    server.close(() => {
      process.exit(1)
    })
  }

  // else: if my node js server is closed the, closed my enviroment

  process.exit(1)

})

// lets check the process.on
//Promise.reject(new Error("I Unhandling Rejection"))
// 3 types of server error , UnhandledRejection, UncaughtException,SIGTERM, SIGINT 

process.on("uncaughtException", (err) => {
  console.log("The uncaughtException is Detected", err)

  if (server) {
    server.close(() => {
      process.exit(1)
    })
  }
  process.exit(1)
})

//throw new Error("Something went wrong!");

process.on("SIGINT", (err) => {
  console.log("The signal is interrupt, we stop this for Maintenance   ", err);

  if (server) {
    server.close(() => {
      process.exit(1)
    })
  }
  process.exit(1);
})


process.on("SIGTERM", (err) => {
  console.log("The signal is Terminate ", err);

  if (server) {
    server.close(() => {
      process.exit(1)
    })
  }
  process.exit(1);

})





