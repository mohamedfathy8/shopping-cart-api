const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const UserSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true , 'يرجى إدخال الاسم'],
        trim: true
    },
    password: {
        type: String,
        required: [true , 'يرجى إدخال كلمة السر'],
        minlength: [12, 'كلمة السر يجب أن تكون 12 أحرف على الأقل']
        
    },
    email: {
        type: String,
        required: [true , 'يرجى إدخال البريد الإلكتروني'],
        unique: true,
        lowercase: true,
        trim: true
    },
    role: {
        type: String,
        enum: ['user' , 'admin'],
        default: 'user'
    },
    profileImage: {
        type: String,
        default: ""
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    passResetCode: String,
    passResetCodeExpire: Date,
    passResetCodeVerified: Boolean,
    changePasswordAt: Date
    
},
    {
        timestamps: true
    }
)

UserSchema.pre('save' , async function (next){
    if(!this.isModified('password'))
        return next()
    this.password = await bcrypt.hash(this.password , 10)
    this.changePasswordAt = Date.now() -1000 ;
    next()
})

UserSchema.methods.comparePassword = async function (enteredPassword) {
    return await bcrypt.compare(enteredPassword , this.password)
}

const user = mongoose.models.user || mongoose.model('user', UserSchema);
module.exports = user;


