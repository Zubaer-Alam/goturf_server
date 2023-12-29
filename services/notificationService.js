// notificationService.js

const admin = require('firebase-admin');
const serviceAccount = require('../firebase_token_sdk/serviceAccountKey.json');
admin.initializeApp({
credential: admin.credential.cert(serviceAccount),
  // ...
});

function sendNotification(token, title, body) {
  const message = {
    token: token,
    notification: {
      title: title,
      body: body,
    },
  };

  return admin.messaging().send(message);
}

module.exports = {
  sendNotification,
};