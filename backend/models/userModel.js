import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            minlength: [3, 'Name must be at least 3 characters long'],
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true,
        },
        password: {
            type: String,
            required: true,
        
        },
        
    },
)

const userModel = mongoose.models.user || mongoose.model("user", userSchema);

export default userModel;