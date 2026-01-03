import mongoose from "mongoose";

const movieSchema = new mongoose.Schema({

    title:{
        type : String,
        required : [true, "por favor ingrese el titulo amigooooo"]
    },
    plot:{
          type : String,
        required : [true, "por favor ingrese el plot amigooooo"]
    }
})

export default  mongoose.models.Movie || mongoose.model('Movie', movieSchema)