import { AsyncHandler } from './../utils/AsyncHandler.js';
import { ApiError } from './../utils/ApiError.js';
import { ApiResponse } from './../utils/ApiResponse.js';
import {pool} from "../config/db.js"

const loginUser = AsyncHandler(async(req, res) => {

});

const signupUser = AsyncHandler(async(req, res) => {

});

const logoutUser = AsyncHandler(async(req, res) => {

});

const refreshAccessToken = AsyncHandler(async(req, res) => {

});

const fetchUser = AsyncHandler(async(req, res) => {

});

export {
    loginUser,
    signupUser,
    logoutUser,
    refreshAccessToken,
    fetchUser
}