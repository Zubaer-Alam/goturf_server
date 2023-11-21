const jwt = require("jsonwebtoken")
const Turf = require("../models/turf/turfOwner.model")

const requireAuth = async (req, res, next) => {
  const { authorization } = req.headers

  if (!authorization) return res.status(401).json({ error: 'Authorization token required' })
  const token = authorization.split(' ')[1]

  try {
    jwt.verify(token, "appleisgoodforhealth")
    next()
  } catch (error) {
    return res.status(401).json({ error: 'Request is not authorized' })
  }
}

module.exports = requireAuth