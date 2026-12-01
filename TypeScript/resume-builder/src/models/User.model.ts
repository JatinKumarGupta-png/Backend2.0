import mongoose from "mongoose";
import bcrypt from "bcrypt";


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: [true, 'Name is requred'],
    },
    email: {
        type: String,
        trim: true,
        required: [true, 'Email is requred'],
        unique:true
    },password: {
        type: String,
        required: [true, 'Password is requred'],
        minlength: [6, 'Password must be at least 6 characters long']
    },
    mobile: {
        type: String,
        required: [true, 'Mobile number is requred']
    }
},{
    timestamps: true
})

userSchema.pre('save', function ():void {
    if(!this.isModified('password')) return;
    this.password = bcrypt.hashSync(this.password, 10)
})

userSchema.methods.comparePassword = function (candidatePassword: string): boolean {
    return bcrypt.compareSync(candidatePassword, this.password)
}                               

const UserModel = mongoose.model('User', userSchema)

export default UserModel;