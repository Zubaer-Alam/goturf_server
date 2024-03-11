const mongoose = require('mongoose');

const groupStageTeam = new mongoose.Schema({
    tournament_id: { type: String, required: true },

    groupName: { type: String },
    
    teamID: {
        type: String, required: true 
    },
    teamName: {
        type: String, required: true 
    },
});


groupStageTeam.index({ tournament_id: 1, teamID: 1 }, { unique: true    });

module.exports = mongoose.model('groupStageTeam', groupStageTeam);
