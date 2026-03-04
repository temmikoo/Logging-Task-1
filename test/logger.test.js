// logger.test.js
// Testaa, että logger-konfiguraatio on luotu oikein ja perusominaisuudet löytyvät.

// Tuodaan Chai-kirjastosta expect-tarkistukset.
const { expect } = require("chai");

// Tuodaan testattava logger src-kansiosta.
const logger = require("../src/logger");

describe("Logger configuration", function () {
  // Testi 1:
  // Tarkistaa, että logger.js exporttaa logger-olion.
  it("should export a logger object", function () {
    expect(logger).to.exist;
    expect(logger).to.be.an("object");
  });

  // Testi 2:
  // Tarkistaa, että loggerilta löytyvät tärkeimmät logitusmetodit.
  it("should have logging methods", function () {
    expect(logger.info).to.be.a("function");
    expect(logger.warn).to.be.a("function");
    expect(logger.error).to.be.a("function");
    expect(logger.log).to.be.a("function");
  });

  // Testi 3:
  // Tarkistaa, että oletuslokitaso on "info" loggerin konfiguraation mukaan.
  it("should use info as default level", function () {
    expect(logger.level).to.equal("info");
  });

  // Testi 4:
  // Tarkistaa, että loggerille on määritetty transportit (konsoli/tiedostot).
  it("should have transports configured", function () {
    expect(logger.transports).to.exist;
    expect(logger.transports.length).to.be.greaterThan(0);
  });
});
