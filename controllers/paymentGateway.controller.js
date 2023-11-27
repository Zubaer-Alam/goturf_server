const { createPayment, executePayment, queryPayment, searchTransaction, refundTransaction } = require('bkash-payment')


const bkashConfig = {
  base_url: 'https://tokenized.pay.bka.sh/v1.2.0-beta',
  username: '01329995147',
  password: 'X]|OBQyX7K;',
  app_key: 'G3kziF8bm2cmupNfxEIEamaLtc',
  app_secret: 'Tq3ur1qcmZ1Q00KMiogz0B5FjuefoDlSmqJUVaLmjUFyH77uSSYZ'
}

const checkout = async (req, res) => {
  try {
    const { amount, callbackURL, orderID, reference } = req.body
    const paymentDetails = {
      amount: amount || 1,
      callbackURL: callbackURL || 'https://server.goturfbd.com/payment/bkash-callback',
      orderID: orderID || 'Booking_101',
      reference: reference || 'Go-Turf'
    }
    const result = await createPayment(bkashConfig, paymentDetails)
    res.send(result)
  } catch (e) {
    console.log(e)
  }
};

const callback = async (req, res) => {
  try {
    const { status, paymentID } = req.query
    let result
    let response = {
      statusCode: '4000',
      statusMessage: 'Payment Failed'
    }
    if (status === 'success') result = await executePayment(bkashConfig, paymentID)

    if (result?.transactionStatus === 'Completed') {
      // payment success 


    }
    if (result) response = {
      statusCode: result?.statusCode,
      statusMessage: `Your Payment is ${result?.statusMessage}`
    }

    // res.send(response)
    res.redirect(`http://localhost:5173/paymentStatus?statusCode=${response.statusCode}&statusMessage=${response.statusMessage}`);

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
