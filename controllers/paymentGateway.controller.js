const { createPayment, executePayment, queryPayment, searchTransaction, refundTransaction } = require('bkash-payment');
const transactionHistoryModel = require('../models/transaction/transactionHistory.model');
const bookingModel = require('../models/booking.model');
const { sendSms } = require('./otp.controller');
const turfOwnerModel = require('../models/turf/turfOwner.model');
const registrationModel = require('../models/tournament/registration.model');
const Tournament = require("../models/tournament/tournament.model");


const bkashConfig = {
  base_url: 'https://tokenized.pay.bka.sh/v1.2.0-beta',
  username: '01329995147',
  password: 'X]|OBQyX7K;',
  app_key: 'G3kziF8bm2cmupNfxEIEamaLtc',
  app_secret: 'Tq3ur1qcmZ1Q00KMiogz0B5FjuefoDlSmqJUVaLmjUFyH77uSSYZ'
}

const checkout = async (req, res) => {
  try {
    const { amount, orderID, reference , type } = req.body
    const callbackURL = `https://server.goturfbd.com/payment/bkash-callback?orderID=${encodeURIComponent(orderID)}&reference=${encodeURIComponent(reference)}&type=${encodeURIComponent(type)}`;
    const paymentDetails = {
      amount: amount,
      callbackURL: callbackURL || `https://server.goturfbd.com/payment/bkash-callback`,
      orderID: orderID,
      reference: reference
    }
    const result = await createPayment(bkashConfig, paymentDetails)
    res.send(result)
  } catch (e) {
    console.log(e)
  }
};

const callback = async (req, res) => {
  try {
    const { status, paymentID, orderID, reference, type } = req.query
    let result
    let response = {
      statusCode: '4000',
      statusMessage: 'Payment Failed'
    }
    if (status === 'success') result = await executePayment(bkashConfig, paymentID)

    if (result?.transactionStatus === 'Completed') {
      // payment success 

      const transactionResult = await transactionHistoryModel.create(result);

     if(type === 'booking') {

      const updatePaidAmount = await bookingModel.findOneAndUpdate(
        {
          _id: orderID
        },

        { $set: { 'payable.paidAmmount': result?.amount } },

      );

      const turfname = await turfOwnerModel.findOne(
        { turf_id: updatePaidAmount?.turf_id },
        'registration_data.turfName'
      );

      let phoneNumbers = ``;
      if (updatePaidAmount?.customerMobile.length === 11) {
        phoneNumbers = `88${updatePaidAmount?.customerMobile}`;
      }

      sendSms(phoneNumbers,
        `Hi ${updatePaidAmount?.customerName}!
Your ${turfname?.registration_data?.turfName} (${updatePaidAmount?.groundName}) booking is confirmed for ${new Date(updatePaidAmount?.bookingDate).toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' })} from ${updatePaidAmount?.slots[0].startTime} to ${updatePaidAmount?.slots[updatePaidAmount?.slots.length - 1].endTime}.
Total Price: ${updatePaidAmount?.payable.grandTotal} TK.
Advance: ${updatePaidAmount?.payable.AdvanceAmmount} TK.
Due: ${+updatePaidAmount?.payable.grandTotal - +updatePaidAmount?.payable.AdvanceAmmount} TK.
Enjoy your playtime!
`);
     }


     if(type === 'tournament') {
        
        const  updatePayemtStatus = await registrationModel.findOneAndUpdate(
          {
            _id: orderID
          },
          { $set: { 'status': 'paid' } },
        );

          const tournamentName = await Tournament.findOne(
            { tournament_id: updatePayemtStatus?.tournament_id },
            'name registration_amount'
          );

          let phoneNumbers = ``;
          if (updatePayemtStatus?.contact_number.length === 11) {
            phoneNumbers = `88${updatePayemtStatus?.contact_number}`;
          }

          sendSms(phoneNumbers,
            `Hi ${updatePayemtStatus?.team?.name || ''}!
Your Tournament Registration is confirmed.
Tournament Name: ${tournamentName?.name || ''}.
Paid Amount: ${tournamentName?.registration_amount || ''} TK.
Enjoy your playtime!`);      
     }


    }


    if (result) response = {
      statusCode: result?.statusCode,
      statusMessage: `Your Payment is ${result?.statusMessage}`
    }


    res.redirect(`https://goturfbd.com/paymentStatus?statusCode=${response.statusCode}&statusMessage=${response.statusMessage}`);

  } catch (e) {
    console.log(e)
  }
};

const refund = async (req, res) => {
  try {
    const { paymentID, trxID, amount } = req.body
    const refundDetails = {
      paymentID,
      trxID,
      amount,
    }
    const result = await refundTransaction(bkashConfig, refundDetails)
    res.send(result)
  } catch (e) {
    console.log(e)
  }
};




module.exports = {
  checkout,
  callback,
  refund,
};
