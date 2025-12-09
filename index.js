// Create a Node JS web server to listen to incoming requests
// Use express.js to enable it

// option#1; "type": "commonjs"
// const express = require("express");
//option#2 using "type": "module" in package.json (replace the existing type)
import express from "express";
import os from "os";
import cors from "cors"; /* to prevent CSRF - Cross-Site Request Forgery */


const PORT = 8888;      /* create a custom port that the app listens to */
const HOST = "127.0.0.1";  /* or use "localhost" */
const OS = os;   /* logging the platform running the server */
const ENV = "DEV";          /* set the mode of development of this project (nothing to do with .env, DEV, UAT, PROD) */

const app = express();      /* invoke express library to be consumed to run the web server */
app.use(cors()); /* allow our app to use cors library */
app.use(express.json());    /* middleware to handle JSON data */

// Create endpoints that this application listens to
// GET, POST, PUT, DELETE, PATCH
// methods provided by Express library for backend app (BE) to handle requests from frontend app (FE)
// .get() property is for BE app to listen to GET request from FE app.
// .send() method is for BE app to send response back to the FE app.
//.listen() method is for BE app to listen to ?
//.status() method is for BE app to return the status code to the FE app.
app.get("/", (req, res) => {   /* Listen to GET request (root directory of the application ("/") */

    // option#1 - long form
    // typical status code: 
    // 200 (success), 201 (no-content), 404 (not-found), 403 (permission-denied), 500 (internal server error)
    // res.statusCode = 200;  /* 200 is the return status code */
    // const msg = "Hello FSD Learner. Running Node.js.";
    // res.send(msg);

    // option#2 short form
    res.status(201).send("Hello FSD Learner./.. Running Node.js") /* message will be printed on browser (http://127.0.0.1:8888) and 201 is the status code returned to the frontend application (can be viewed in the browser - inspect - network) */
});

//creating a new GET endpoint for about
//call it from a web browser: http://127.0.0.1:8888/about
app.get("/about", (req, res) => {
    res.statusCode = 200;  /* 200 is the return status code */
    const msg = "About this web site.";
    res.send(msg);
})

//creating a new POST endpoint for login
// creating a new endpoint for login
app.post("/login", (req, res) => {
    // console.log(req.body);
    // const { username, password } = req.body;
    // console.log("received username:", username);
    // console.log("received passowrd:", password);

    const pseudoUsername = "user1";             // pseudo username
    const pseudoPassword = "pwd";               // pseudo password

    const { username, password } = req.body;    // obtain the username and password as an object

    if(username === pseudoUsername && password === pseudoPassword)
        return res.status(200).send({msg: "You have logged in successfully"});
    
    return res.status(403).send({msg: "Permission denied. Please try again."});
})

// Set up the app to listen via HOST and PORT (http://127.0.0.1:8888)
app.listen(PORT, HOST);
console.log(`Running service on: ${HOST} on port ${PORT} on OS ${OS.platform}.`);

