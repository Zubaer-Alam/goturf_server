const User = require("../models/user/user.model");
const playerRequest = require("../models/user/playerSearch.model");
const { createToken } = require("../util");

// LOGIN
const loginUser = async (req, res) => {
  const { number, password } = req.body;
  try {
    const user = await User.login(number, password);
    console.log(user)
    const token = await createToken(number);
    res
      .status(200)
      .cookie("jwt", token)
      .json({ name: user.name, number, token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// REGISTER
const registerUser = async (req, res) => {
  const { name, number, password } = req.body;
  try {
    await User.register(name, number, password);
    const token = createToken(number);
    res.status(200).cookie("jwt", token).json({ name, number, token });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

const addPlayerRequest = async (req, res) => {
  const {
    number,
    sportsType,
    playerType,
    playerQuantity,
    groundName,
    groundLocation,
    dateTimes,
  } = req.body;

  const userExists = await User.findOne({number})

  !userExists && res.status(404).json({error:"user not found"})

  const request = new playerRequest({
    sport: sportsType,
    player_type: playerType,
    player_qty: playerQuantity,
    ground_name: groundName,
    ground_location: groundLocation,
    match: dateTimes,
    number,
  });

  await request.save();
  res.status(200).json({message:"Data inserted Successfully"})
};

const addMatchReq = async (req,res)=>{

}

module.exports = { loginUser, registerUser, addPlayerRequest, addMatchReq };