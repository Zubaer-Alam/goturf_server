const mongoose = require("mongoose");

const transactionHistorySchema = mongoose.Schema({
    paymentID: { type: String },
    trxID: { type: String },
    transactionStatus: { type: String },
    amount: { type: String },
    currency: { type: String },
    intent: { type: String },
    paymentExecuteTime: { type: String },
    merchantInvoiceNumber: { type: String },
    payerReference: { type: String },
    customerMsisdn: { type: String },
    statusCode: { type: String },
    statusMessage: { type: String },
});

module.exports = mongoose.model("TransactionHistory", transactionHistorySchema);
