const jwt = require("jsonwebtoken")
const Turf = require("../models/turf/turfOwner.model")

const requireAuth = async (req, res, next) => {
  const { authorization } = req.headers

  if (!authorization) {
    return res.status(401).json({error: 'Authorization token required'})
  }

  const token = authorization.split(' ')[1]

  try {
    const { turf_id } = jwt.verify(token, "appleisgoodforhealth")
    req.user = await Turf.findOne({ turf_id }).select('turf_id')
    next()
  } catch (error) {
    console.log(error)
    res.status(401).json({error: 'Request is not authorized'})
  }
}

module.exports = requireAuth