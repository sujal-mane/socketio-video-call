import { Schema } from "mongoose";

const meetingSchema = new Schema({
    userId :{
        type:string,
    },
     meetingCode:{
        type:string, 
        required:true
},
date :{
    type:date,
    default:Date.now
}
});
const meeting=mongoose.model("Meeting" ,meetingSchema);
export {meeting};