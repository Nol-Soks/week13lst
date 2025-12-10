"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
require('dotenv').config();
const express_1 = __importDefault(require("express"));
const mintTokens_1 = require("./mintTokens");
const app = (0, express_1.default)();
app.post('/helius', async (req, res) => {
    const fromAddress = req.body.fromAddress;
    const toAddress = req.body.toAddress;
    const amount = req.body.amount;
    const type = "received_native_sol";
    if (type === "received_native_sol") {
        await (0, mintTokens_1.mintTokens)(fromAddress, toAddress, amount);
    }
    else {
        // What could go wrong here?
        await (0, mintTokens_1.burnTokens)(fromAddress, toAddress, amount);
        await (0, mintTokens_1.sendNativeTokens)(fromAddress, toAddress, amount);
    }
    res.send('Transaction successful');
});
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});
//# sourceMappingURL=index.js.map