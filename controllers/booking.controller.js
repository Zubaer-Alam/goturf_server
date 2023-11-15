const booking = require("../models/booking.model");
const TurfProfile = require("../models/turf/turfProfile.model");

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
    const { turf_id, customerName, customerMobile, groundId, sportsType, bookingDate, slotType, slotPrice, slotID, payable } = req.body;

    const existingBooking = await booking.findOne({
      turf_id,
      bookingDate,
      slotID: JSON.parse(slotID)
    });

    if (existingBooking) {
      return res.status(400).json({
        message: "Booking already exists for the specified turf, date, and slots",
        ok: false,
      });
    }

    const BookingObject = {
      turf_id,
      customerName,
      customerMobile,
      groundId,
      sportsType,
      bookingDate,
      slotType,
      slotPrice,
      slotID: JSON.parse(slotID),
      payable: JSON.parse(payable)
    };

    const result = await booking.create(BookingObject);

    res.json({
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


const bookedSlotList = async (req, res) => {
  try {
    const { turf_id, groundId, bookingDate } = req.body;



    const bookedSlots = await booking.find({
      turf_id,
      groundId,
      bookingDate,
    },
      'slotID'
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






module.exports = { getFormData, createBooking, bookedSlotList };
