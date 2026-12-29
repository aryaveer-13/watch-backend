import { asyncHandler } from "../utils/asyncHandler.js";
import { apiResponse } from "../utils/apiResponse.js";
// import { apiError } from "../utils/apiError.js";

const healthcheck = asyncHandler(async(req, res) => {

    // we are here checking is everything working properly
    
    return res
    .status(200)
    .json(
        new apiResponse(200, "Everything is working fine")
    )
})

export{
    healthcheck
}