const {default: mongoose} = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true, 
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
        },
        password: { 
            type: String,
            required: [true, "Password is required"],
        },
    },

    {
        timestamps: true,
    }
);

const UserModel = mongoose.model("Users", userSchema);

module.exports = UserModel;