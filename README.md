# Task 1 - Implement Logging library

## Description

This project demonstrates how to integrate the Winston logging library into a Node.js application.

The program writes log messages:

- to the console
- to `logs/combined.log`
- and error messages also to `logs/error.log`

## Technologies

- Node.js (used version: 22.14.0)
- Winston 3.11.0

## Project structure

- `src/logger.js` = Winston logger configuration
- `src/main.js` = Simple main program that writes example log messages
- `.gitignore` = Ignores generated/reproducible files (`node_modules`, `logs`, etc.)

## Installation

1. Open terminal in the project folder
2. Run `npm install`

## Running the program

Run:
`node src/main.js`

## Expected output

After running the program:

- log messages are shown in the console
- `logs/combined.log` is created
- `logs/error.log` is created

## Logging configuration

The logger is configured with:

- timestamp
- JSON format
- console transport
- file transport for all logs
- file transport for error logs only

## Running tests

Run:
`npm test`

## Test coverage (Task 1)

Implemented tests verify that:

- `logger.js` exports a logger object
- logger has methods `info`, `warn`, `error`, and `log`
- logger default level is `info`
- logger has transports configured
