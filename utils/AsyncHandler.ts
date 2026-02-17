import { NextRequest, NextResponse } from "next/server";

// Define the type for the function being wrapped
type HandlerFunction = (
  req: NextRequest,
  params: any // For dynamic routes like [id]
) => Promise<NextResponse | Response> | NextResponse | Response;

const asyncHandler = (handler: HandlerFunction) => {
  return async (req: NextRequest, params: any) => {
    try {
      return await handler(req, params);
    } catch (error: any) {
      // Logic to format the error using your ApiError class
      const statusCode = error.statusCode || 500;
      const message = error.message || "Internal Server Error";
      
      return NextResponse.json(
        {
          success: false,
          message,
          errors: error.errors || [],
        },
        { status: statusCode }
      );
    }
  };
};

export { asyncHandler };