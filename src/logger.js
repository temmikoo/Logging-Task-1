// logger.js
// Winston-loggerin konfiguraatio

// Tuodaan Winstonin loggerin luontiin tarvittavat osat.
const { createLogger, transports, format } = require("winston");

// Sovelluksen yhteinen logger:
// - lokit konsoliin
// - error-lokit error.log -tiedostoon
// - kaikki lokit combined.log -tiedostoon
const logger = createLogger({
  level: "info",
  format: format.combine(format.timestamp(), format.json()),
  transports: [
    new transports.Console(),
    new transports.File({ filename: "logs/error.log", level: "error" }),
    new transports.File({ filename: "logs/combined.log" }),
  ],
});

// Viedään logger muiden tiedostojen käyttöön.
module.exports = logger;
