"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const kafkajs_1 = require("kafkajs");
const kafka = new kafkajs_1.Kafka({
    brokers: ["localhost:29092"],
    clientId: "my-app"
});
exports.default = kafka;
