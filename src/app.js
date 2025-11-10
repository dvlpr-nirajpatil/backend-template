const express = require("express");
const morgan = require("../src/middlewares/morgan.middleware");
const logger = require("../src/core/logger");
const notFound = require("../src/middlewares/not_found.middleware");
const error_handler = require("../src/middlewares/error_handler.middleware");

const app = express();

//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
//MIDDLEWARES
//----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(morgan(logger));
app.use(notFound);
app.use(error_handler);

module.exports = app;
