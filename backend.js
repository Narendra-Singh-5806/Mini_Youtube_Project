import mongoose from "mongoose"

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },
        password: {
            type: String,
            required: true,
            
        },
        
    }, {timestamps: true}
)
//todos
export const User = mongoose.model()

import mongoose from "mongoose"

const todoSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true,
    },
    complete: {
        type: Boolean,
        default: false,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    subTodos: [
        {
            type:  mongoose.Schema.Types.ObjectId,
            ref: "SubTodo",
        }
    ] //array of subtodos
}, {timestamps: true})

export const Todo = mongoose.mode("Todo", todoSchema)

//subtodos
import mongoose from "mongoose"

const subTodoSchema = new mongoose.schema({
    content: {
        type: String,
        required: true,
    },
    complete: {
        type: Boolean,
        default: false,
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    }
}, {timestamps: true})

export const SubTodo = mongoose.model('SubTodo', subTodoSchema)

//E-commerce
//E-commerce -> users
import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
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
    }
}, {timeStamps: true})

export const User = mongoose.model("User", userSchema)
//E-commerce -> category
import mongoose from "mongoose"

const categorySchema = new mongoose.schema({
    name: {
        type: String,
        required: true,
    },
}, {timeStamps: true})

export const Category = mongoose.model("Category", categorySchema)
//E-commerce -> product
import mongoose from "mongoose"

const productSchema = new mongoose.schema({
    description: {
        type: String,
        required: true,
    },
    name: {
        type: String,
        required: true,
    },
    productImage: {
        type: String,
    },
    price:{
        type: Number,
        default: 0,
    },
    stock: {
        type: Number,
        default: 0,
    },
    category: {
        type: mongoose.Schema.types.ObjectId,
        ref: "Category",
        required: true,
    },
    owner: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }
}, {timeStemps: true})

export const Product = mongoose.model("Product", productSchema)
//E-commerce -> order
import mongoose from "mongoose"

const orderItemSchema = new mongoose.Schema({
    productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
    },
    quantity: {
        type: Number,
        required: true,
    },
}, {timeStamps: true})

const orderSchema = new mongoose.Schema({
    orderPrice: {
        type: Number,
        required: true,
    },
    custmor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
    },
    orderItems: {
        type: [orderItemSchema],
    },
    address: {
        type: String,
        required: true,
    },
    status: {
        type: String,
        enum: ["PENDING", "CANCELLED", "DELIVERED"],
        default: "PENDING"
    }
}, {timestamps: true})

//hospital managment 
//doctors
import mongoose from "mongoose"

const doctorSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    salary: {
        type: Number,
        required: true,
    },
    qualification: {

    }
}, {timeStemps: true})

export const Doctor = mongoose.model("Doctor", doctorSchema);
//patients
import mongoose from "mongoose"

const patientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    diagonesedWith: {
        type: String,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
    age: {
        type: Number,
        required: true,
    },
    bloodGroup: {
        type: String,
        required: true,
    },
    gender: {
        type: String,
        enum: ["M", "F", "O"],
        required: true,
    },
    admittedIn: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Hospital"
    },
}, {timStemps: true})

export const Patient = mongoose.model("Patient", patientSchema);
//hostpital
import mongoose from "mongoose"

const hospitalSchema = new mongoose.Schema({}, {timeStemps: true})

export const Hospital = mongoose.model("Hospital", hospitalSchema);
//medical
import mongoose from "mongoose"

const medicalSchema = new mongoose.Schema({}, {timeStemps: true})

export const Medical = mongoose.model("Medical", medicalSchema);