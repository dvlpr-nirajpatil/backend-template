require("dotenv").config();
const dbConnect = require("./src/config/db.config");
const app = require("./src/app");
const logger = require("./src/core/logger");

const port = process.env.PORT;

dbConnect();

app.listen(port, () => {
  logger.info(`SERVER IS RUNNING AT PORT ${port}`);
});
