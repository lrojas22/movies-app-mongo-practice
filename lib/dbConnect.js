import  mongoose from 'mongoose'
const URI_MONGO = process.env.URI_MONGO

const connectDb = async() => {
    if (mongoose.connection.readyState >= 1) {
        console.log("Mongo ya estaba conectado ⚡");
        return;
    }
    
    try {
        await mongoose.connect(URI_MONGO)
      console.log('Mongo DB conectado 🚀')  
    } catch (error) {
        console.log('Error conectando  a MongoDb',error)   
        process.exit(1)
    }
} 

export default connectDb;