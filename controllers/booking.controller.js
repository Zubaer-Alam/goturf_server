const booking = require("../models/booking.model");
const turfExpenseModel = require("../models/turf/turfExpense.model");
const TurfProfile = require("../models/turf/turfProfile.model");
const mongoose = require("mongoose")
const User = require("../models/user/user.model");
const notificationService = require('../services/notificationService');
const turfOwner = require("../models/turf/turfOwner.model");

const checkAndSendNotifications = async (req, res) => {

  try {
    const notificationTitle = 'Real Turf';
    const notificationData = JSON.stringify({
      imageUrl: '1701264099478artwork_football.png', // Replace with your actual image URL
      body: 'Your are deadlined.',
    });
    const fcm_token = 'fy2OFrEXSEW-LSYN9M3OVd:APA91bGlzkZIcsRHIkMGbCGTcARkJIS7nT0dkX9cubZn1TVUlc5l7ivFu-OM1dzPbV0TqLw0g4atFPAk6oGJbXh3NuR2VWre8PFcxkF4wNesvP4sgIv7RMC6gn6jJI-unmXXU14-YzbI';
    const response = await notificationService.sendNotification(fcm_token, notificationTitle, notificationData);

    const responses = [];
    responses.push(response);

    res.status(200).json({ success: `${responses}` });
  } catch (error) {
    console.error('Error sending notification:', error);
    res.status(500).json({ error: `${error}` });
  }

  // try {
  //   // Calculate the time 3 hours before the current time
  //   const notificationTime = new Date();
  //   notificationTime.setHours(notificationTime.getHours() - 3);

  //   // Fetch bookings with deadlines within the next 3 hours
  //   const upcomingBookings = await booking.find({
  //     deadline: { $gte: notificationTime, $lte: new Date() },
  //   });

  //   // Array to store responses
  //   const responses = [];
  //   responses.push(notificationTime)
  //   // Iterate through the upcoming bookings and send notifications
  //   for (const booking of upcomingBookings) {
  //     try {
  //       const { user_id, deadline } = booking;

  //       // Fetch the user from the User model based on user_id
  //       const user = await User.findById(user_id);

  //       if (user) {
  //         const { fcm_token } = user;

  //         if (Array.isArray(fcm_token) && fcm_token.length > 0) {
  //           const notificationTitle = 'Deadline Notification';
  //           const notificationBody = `Your booking deadline for ${deadline} is approaching.`;

  //           // Send notification to each device
  //           for (const fcmToken of fcm_token) {
  //             try {
  //               // Send notification and store the response
  //               const response = await notificationService.sendNotification(fcmToken, notificationTitle, notificationBody);
  //               responses.push(response);
  //               console.log('Notification sent successfully:', response);
  //             } catch (error) {
  //               console.error('Error sending notification:', error);
  //               responses.push({ error: `Error sending notification: ${error.message}` });
  //             }
  //           }
  //         } else {
  //           console.error(`No valid FCM tokens found for user with id ${user_id}.`);
  //           responses.push({ error: `No valid FCM tokens found for user with id ${user_id}.` });
  //         }
  //       } else {
  //         console.error(`User with id ${user_id} not found.`);
  //         responses.push({ error: `User with id ${user_id} not found.` });
  //       }
  //     } catch (error) {
  //       console.error('Error processing booking:', error);
  //       responses.push({ error: `Error processing booking: ${error.message}` });
  //     }
  //   }

  //   // Send responses array as the HTTP response
  //   res.json({ responses });
  // } catch (error) {
  //   console.error('Error fetching/updating bookings:', error);
  //   res.status(500).json({ error: `Error fetching/updating bookings: ${error.message}` });
  // }
};





const getFormData = async (req, res) => {
  const { sportsType, groundName, turf_id } = req.body;

  try {
    if (!sportsType) {
      const turf = await TurfProfile.findOne({ turf_id: turf_id });

      if (turf) {
        const sportsTypes = turf.grounds.map((ground) => ground.sportsType);

        if (sportsTypes.length > 0) {
          res.status(200).json({ sportsTypes });
        } else {
          res.status(404).json({ error: "No sports types found for this turf" });
        }
      } else {
        res.status(404).json({ error: "Turf not found" });
      }
    } else if (groundName) {
      const matchingGround = await TurfProfile.findOne({
        turf_id: turf_id,
        "grounds.sportsType": sportsType,
        "grounds.groundName": groundName,
      });

      if (matchingGround) {
        res.status(200).json({
          groundConfig: matchingGround.grounds[0].groundConfig,
        });
      } else {
        res.status(404).json({ error: "Ground not found" });
      }
    } else {
      const groundNames = await TurfProfile.distinct("grounds.groundName", {
        turf_id: turf_id,
        "grounds.sportsType": sportsType,
      });
      res.status(200).json({ groundNames });
    }
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
};

const createBooking = async (req, res) => {
  try {
    const { turf_id,
      customerName, customerMobile,
      groundId, groundName,
      sportsType, bookingDate,
      slotType, slotPrice, slots, payable, bookingMethod, user_id } = req.body;

    const existingBooking = await booking.findOne({
      turf_id,
      bookingDate,
      // slotID: JSON.parse(slotID)
      slots: JSON.parse(slots)
    });

    if (existingBooking) {
      return res.status(400).json({
        message: "Booking already exists for the specified turf, date, and slots",
        ok: false,
      });
    }

    const BookingObject = {
      turf_id,
      user_id,
      customerName,
      customerMobile,
      groundId,
      groundName,
      sportsType,
      bookingDate,
      slotType,
      slotPrice,
      slots: JSON.parse(slots),
      payable: JSON.parse(payable),
      bookingMethod
    };

    const result = await booking.create(BookingObject);

    res.json({
      orderID: result._id,
      message: "Booking successfully created",
      ok: true,
    });
  } catch (error) {
    console.error("Error creating booking:", error);
    res.status(500).json({
      message: "Error creating booking",
      error: error.message,
    });
  }
};

const updateBookingPaidAmmount = async (req, res) => {
  try {
    const { bookingId, paidAmmount } = req.body;


    const bookingResult = await booking.findOne({ _id: bookingId });
    const turfId = bookingResult.turf_id;
    const turfOwnerResult = await turfOwner.findOne({ turf_id: turfId });
    const fcmToken = turfOwnerResult.fcm_token;

    const result = await booking.findOneAndUpdate(
      { _id: bookingId },
      { $set: { "payable.paidAmmount": paidAmmount } },
      { upsert: true, new: false }
    );

    if (!result) {
      return res.status(404).json({
        message: "Booking not found",
        ok: false,
      });
    }

    res.json({
      message: "Paid amount successfully updated",
      ok: true
    });

    const notificationTitle = 'New Booking';
    const notificationData = JSON.stringify({
      imageUrl: '1701264099478artwork_football.png', // Replace with your actual image URL
      body: 'A new booking has added',
    });
    const response = await notificationService.sendNotification(fcmToken, notificationTitle, notificationData);

  } catch (error) {
    console.error("Error updating booking:", error);
    res.status(500).json({
      message: "Error updating booking",
      error: error.message,
    });
  }
};

const updateBookingPayment = async (req, res) => {
  try {
    const { bookingId, payable } = req.body;


    const result = await booking.findOneAndUpdate(
      { _id: bookingId },
      { $set: { "payable": JSON.parse(payable) } },
      { upsert: true, new: false }
    );

    if (!result) {
      return res.status(404).json({
        message: "Booking not found",
        ok: false,
      });
    }

    res.json({
      message: "Paid amount successfully updated",
      ok: true
    });
  } catch (error) {
    console.error("Error updating booking:", error);
    res.status(500).json({
      message: "Error updating booking",
      error: error.message,
    });
  }
};

const deleteBooking = async (req, res) => {
  try {
    const { bookingId } = req.body;

    const result = await booking.deleteOne({ _id: bookingId });
    if (result.deletedCount === 1) {
      res.status(200).json({
        ok: true,
        message: "Booking deleted successfully",
      });
    } else {
      res.status(404).json({
        ok: false,
        message: "Booking not found",
      });
    }


  } catch (error) {
    console.error("Error deleting booking:", error);
    res.status(500).json({
      message: "Error deleting booking",
      error: error.message,
    });
  }

}

const bookedSlotList = async (req, res) => {
  try {
    const { turf_id, groundId, bookingDate } = req.body;



    const bookedSlots = await booking.find({
      turf_id,
      groundId,
      bookingDate,
    },
      'slots'
    );

    res.json({
      message: "Booked slots retrieved successfully",
      bookedSlots,
      ok: true,
    });
  } catch (error) {
    console.error("Error creating booking:", error);
    res.status(500).json({
      message: "Error creating booking",
      error: error.message,
    });
  }
};

const getAllTurfBookingById = async (req, res) => {
  try {
    const { turf_id, groundId, bookingDate, slotType } = req.body;

    const allTurfBooking = await booking.find({
      turf_id,
      groundId,
      bookingDate,
      slotType,
    });

    res.json({
      message: "Booked slots retrieved successfully",
      allTurfBooking,
      ok: true,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating booking",
      error: error.message,
    });
  }
};

const getBookingsByTurfId = async (req, res) => {
  const { turf_id, deletionStatus, month } = req.body

  const query = { turf_id };

  if (deletionStatus !== undefined) {
    query.deletionStatus = deletionStatus;
  }

  if (month !== undefined) {
    const startDate = `${month}-01`;
    const endDate = `${month}-31`;
    query.bookingDate = {
      $gte: new Date(startDate),
      $lte: new Date(endDate)
    };
  }

  try {
    const bookings = await booking.find(query);
    res.status(200).json({ bookings })
  } catch (error) {
    res.status(500).json({ message: "Internal Server Error" })
  }
}

const getYearlyAmount = async (req, res) => {
  const { turf_id, year } = req.body;

  try {
    const startDate = `${year}-01-01`;
    const endDate = `${year}-12-31`

    const bookings = await booking.find({
      turf_id,
      bookingDate: {
        $gte: startDate,
        $lte: endDate,
      },
    });

    const expense = await turfExpenseModel.find({
      turf_id,
      date: {
        $gte: startDate,
        $lte: endDate,
      },
    });

    const monthlyPaidAmounts = {};
    const monthlyExpenseAmounts = {};

    bookings.forEach((booking) => {
      const month = new Date(booking.bookingDate).getMonth() + 1;
      const paidAmount = parseFloat(booking.payable.paidAmmount) || 0;

      if (!monthlyPaidAmounts[month]) {
        monthlyPaidAmounts[month] = 0;
      }

      monthlyPaidAmounts[month] += paidAmount;
    });


    expense.forEach((exp) => {
      const month = new Date(exp.date).getMonth() + 1;
      const expenseAmount = parseFloat(exp.amount) || 0;

      if (!monthlyExpenseAmounts[month]) {
        monthlyExpenseAmounts[month] = 0;
      }

      monthlyExpenseAmounts[month] += expenseAmount;
    });

    res.status(200).json({ monthlyPaidAmounts, monthlyExpenseAmounts });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal Server Error" });
  }
};

const getBookingsByUserId = async (req, res) => {
  const { user_id } = req.body;

  const page = parseInt(req.query.page) || 1;
  const pageSize = parseInt(req.query.pageSize) || 10;
  const skip = (page - 1) * pageSize;

  try {
    const bookings = await booking.aggregate([
      { $match: { user_id, "payable.subTotal": { $ne: '0' } } },
      {
        $lookup: {
          from: "turves",
          localField: "turf_id",
          foreignField: "turf_id",
          as: "turf",
        },
      },
      {
        $unwind: "$turf",
      },
      {
        $addFields: {
          turfName: "$turf.registration_data.turfName",
          turf_logo: "$turf.turf_logo",
          turf_cover: "$turf.cover_photo",
        },
      },
      {
        $project: {
          isDeletable: {
            $cond: {
              if: { $gt: ["$deadline", "$$NOW"] },
              then: true,
              else: false,
            },
          },
          turf_id: 1,
          user_id: 1,
          customerName: 1,
          customerMobile: 1,
          groundId: 1,
          groundName: 1,
          sportsType: 1,
          bookingDate: 1,
          slotType: 1,
          slotPrice: 1,
          slots: 1,
          payable: 1,
          bookingMethod: 1,
          booking_id: 1,
          deletionStatus: 1,
          turfName: 1,
          turf_logo: 1,
          turf_cover: 1,
          createdAt: 1,
        },
      },
      { $sort: { createdAt: -1 } },
      { $skip: skip },
      { $limit: pageSize }
    ]);
    res.status(200).json({ bookings });
  } catch (error) {
    res.status(500).json({ message: "Error while fetching bookings", error: error.message });
  }
};

const daily = async (req, res) => {
  try {
    let targetDate = req.body.date ? new Date(req.body.date) : new Date();
    const { turf_id } = req.body
    const bookings = await booking.find({ turf_id, bookingDate: targetDate.toISOString().slice(0, 10) });

    let totalPaidAmount = 0;
    for (const booking of bookings) {
      if (booking.payable && booking.payable.paidAmmount) {
        totalPaidAmount += parseFloat(booking.payable.paidAmmount);
      }
    }
    res.status(200).json({ totalPaidAmount });
  } catch (error) {
    res.status(500).json({ error: "Server Error" });
  }
}

const monthly = async (req, res) => {
  const { month, year, turf_id, slotType } = req.body

  try {
    targetDate = new Date(`${year}-${month}-01`);
    let startDate = new Date(targetDate.getFullYear(), targetDate.getMonth(), 2);
    let endDate = new Date(targetDate.getFullYear(), targetDate.getMonth() + 1, 0);

    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(23, 59, 59, 999);

    // return res.status(200).json({ startDate: startDate.toISOString().slice(0, 10), endDate: endDate.toISOString().slice(0, 10) })

    if ((month && year) && (targetDate.getMonth() + 1 !== parseInt(month) || targetDate.getFullYear() !== parseInt(`${year}`))) {
      return res.status(401).json({ message: "Invalid Month and Year combination" });
    }

    const bookings = await booking.find({
      turf_id,
      slotType,
      bookingDate: { $gte: startDate.toISOString().slice(0, 10), $lte: endDate.toISOString().slice(0, 10) }
    });

    // let totalPaidAmount = 0;
    // for (const booking of bookings) {
    //   if (booking.payable && booking.payable.paidAmmount) {
    //     totalPaidAmount += parseFloat(booking.payable.paidAmmount);
    //   }
    // }

    return res.status(200).json({ bookings });
  } catch (error) {
    return res.status(500).json({ error: "Server Error" });
  }
};

const monthlyIncome = async (req, res) => {
  const { month, year, turf_id } = req.body

  try {
    // targetDate = new Date(`${year}-${month}-01`);
    // let startDate = new Date(targetDate.getFullYear(), targetDate.getMonth(), 2);
    // let endDate = new Date(targetDate.getFullYear(), targetDate.getMonth() + 1, 0);

    // startDate.setHours(0, 0, 0, 0);
    // endDate.setHours(23, 59, 59, 999);

    // return res.status(200).json({ startDate: startDate.toISOString().slice(0, 10), endDate: endDate.toISOString().slice(0, 10) })

    // if ((month && year) && (targetDate.getMonth() + 1 !== parseInt(month) || targetDate.getFullYear() !== parseInt(`${year}`))) {
    //   return res.status(401).json({ message: "Invalid Month and Year combination" });
    // }

    const bookings = await booking.find({
      turf_id,
      // bookingDate: { $gte: startDate.toISOString().slice(0, 10), $lte: endDate.toISOString().slice(0, 10) }
      bookingDate: { $gte: `${year}-${month}-01`, $lte: `${year}-${month}-31` }
    });

    let totalPaidAmount = 0;
    for (const booking of bookings) {
      if (booking.payable && booking.payable.paidAmmount) {
        totalPaidAmount += parseFloat(booking.payable.paidAmmount);
      }
    }

    return res.status(200).json({ totalPaidAmount });
  } catch (error) {
    return res.status(500).json({ error: "Server Error" });
  }
};

const bookingCount = async (req, res) => {
  const { month, year } = req.body;

  try {
    let targetDate = new Date(`${year}-${month}-01`);
    let startDate = new Date(targetDate.getFullYear(), targetDate.getMonth(), 1);
    let endDate = new Date(targetDate.getFullYear(), targetDate.getMonth() + 1, 0);

    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(23, 59, 59, 999);

    if ((month && year) && (targetDate.getMonth() + 1 !== parseInt(month) || targetDate.getFullYear() !== parseInt(`${year}`))) {
      return res.status(401).json({ message: "Invalid Month and Year combination" });
    }

    const manualBookings = await booking.countDocuments({
      bookingMethod: "manual",
      bookingDate: { $gte: startDate.toISOString().slice(0, 10), $lte: endDate.toISOString().slice(0, 10) }
    });

    const onlineBookings = await booking.countDocuments({
      bookingMethod: "online",
      bookingDate: { $gte: startDate.toISOString().slice(0, 10), $lte: endDate.toISOString().slice(0, 10) }
    });

    return res.status(200).json({ manualBookings, onlineBookings });
  } catch (error) {
    return res.status(500).json({ error: "Server Error" });
  }
};

const bookingCountByTurfId = async (req, res) => {
  const { month, year, turf_id } = req.body;

  try {
    let targetDate = new Date(`${year}-${month}-01`);
    let startDate = new Date(targetDate.getFullYear(), targetDate.getMonth(), 1);
    let endDate = new Date(targetDate.getFullYear(), targetDate.getMonth() + 1, 0);

    startDate.setHours(0, 0, 0, 0);
    endDate.setHours(23, 59, 59, 999);

    if ((month && year) && (targetDate.getMonth() + 1 !== parseInt(month) || targetDate.getFullYear() !== parseInt(`${year}`))) {
      return res.status(401).json({ message: "Invalid Month and Year combination" });
    }

    const manualBookings = await booking.countDocuments({
      turf_id,
      bookingMethod: "manual",
      bookingDate: { $gte: startDate.toISOString().slice(0, 10), $lte: endDate.toISOString().slice(0, 10) }
    });

    const onlineBookings = await booking.countDocuments({
      turf_id,
      bookingMethod: "online",
      bookingDate: { $gte: startDate.toISOString().slice(0, 10), $lte: endDate.toISOString().slice(0, 10) }
    });

    return res.status(200).json({ manualBookings, onlineBookings });
  } catch (error) {
    return res.status(500).json({ error: "Server Error" });
  }
};

const monthlybookingCountByTurfId = async (req, res) => {
  const { month, turf_id } = req.body;
  let startDate, endDate;
  if (month !== undefined) {
    startDate = `${month}-01`;
    endDate = `${month}-31`;
  }

  try {

    const bookings = await booking.find({
      turf_id: turf_id,
      bookingDate: {
        $gte: startDate,
        $lte: endDate
      }
    });




    return res.status(200).json({ bookings });
  } catch (error) {
    return res.status(500).json({ error: "Server Error" });
  }
};

const requestBookingDeletion = async (req, res) => {
  const { booking_id } = req.body
  try {
    await booking.updateOne(
      { _id: booking_id },
      { $set: { deletionStatus: true } }
    )
    res.status(200).json({ message: "Your request for deletion of selected booking has been submitted. Pending approval" })
  } catch (error) {
    res.status(500).json({ message: 'Error deleting booking', error: error.message });
  }
}

const getDeletedBookingsByUserId = async (req, res) => {
  const { user_id } = req.body
  try {
    const deletedBookingsCollection = mongoose.connection.collection('deletedBookings');
    const deletedBookings = await deletedBookingsCollection.find({ user_id }).toArray()
    res.status(200).json(deletedBookings)
  } catch (error) {
    res.status(500).json({ message: "An error occured while fetching bookings", error: error.message })
  }
}

const getDeletedBookingsByTurfId = async (req, res) => {
  const { turf_id } = req.body
  try {
    const deletedBookingsCollection = mongoose.connection.collection('deletedBookings');
    const deletedBookings = await deletedBookingsCollection.find({ turf_id }).toArray()
    res.status(200).json(deletedBookings)
  } catch (error) {
    res.status(500).json({ message: "An error occured while fetching bookings", error: error.message })
  }
}

module.exports = {
  checkAndSendNotifications,
  getFormData,
  createBooking,
  updateBookingPayment,
  updateBookingPaidAmmount,
  bookedSlotList,
  getAllTurfBookingById,
  deleteBooking,
  getDeletedBookingsByUserId,
  getDeletedBookingsByTurfId,
  getBookingsByTurfId,
  getBookingsByUserId,
  requestBookingDeletion,
  daily, monthly,
  monthlyIncome,
  bookingCount,
  getYearlyAmount,
  bookingCountByTurfId,
  monthlybookingCountByTurfId,
};