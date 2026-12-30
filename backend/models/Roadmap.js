const mongoose = require('mongoose');

const roadmapSchema = new mongoose.Schema({
    user : {
        type : mongoose.Schema.Types.ObjectId,
        ref : 'User',
        required : true
    },
    query : {
        type : String,
        required: true
    },
    roadmapText : {
        type : String,
        required : true
    },
    // The topics of this roadmap in learning order, each with its own resources
    steps : [
        {
            title : String,
            resources : [
                {
                    title : String,
                    description : String,
                    url : String,
                    // "type" is a special word in Mongoose, so it needs { type : String }
                    type : { type : String },
                    level : String
                }
            ]
        }
    ],
    // Simple list of all resources in this roadmap
    resourcesUsed : [
        {
            title : String,
            url : String
        }
    ]
} , {timestamps:true});

const Roadmap = mongoose.model('Roadmap' , roadmapSchema);
module.exports = Roadmap;