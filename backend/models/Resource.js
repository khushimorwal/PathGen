const mongoose = require('mongoose');
const resourceSchema = new mongoose.Schema({
    title : {
        type : String,
        required : true
    },
    description : {
        type : String,
        required : true
    },
    url : {
        type : String,
        required : true,
        // Only normal web links are allowed
        match : [/^https?:\/\//, 'URL must start with http:// or https://']
    },
    type : {
        type : String,
        enum : ['video' , 'article' , 'documentation' , 'course'],
        required : true
    },
    topic : {
        type : String,
        required : true
    },
    // Smaller part of the topic, for example "Indexes" inside MongoDB
    subtopic : {
        type : String
    },
    // Position in the learning order: 1 comes first.
    // Roadmaps use only the resources that have an order.
    order : {
        type : Number
    },
    level: {
        type : String,
        enum : ['beginner' , 'intermediate' , 'advanced'],
        required : true
    },
    isFree: {
        type : Boolean,
        default:true
    },
    embedding: {
        type:[Number],
        default:[]
    }
}, {timestamps:true});

const Resource = mongoose.model('Resource' , resourceSchema);

module.exports = Resource;
