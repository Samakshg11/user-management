import { ZodError } from "zod";

export const validate = (schema) => (req, res, next) => {
    try {
req.body = schema.parse(req.body);
next();
    } catch (err) {
console.log("ZOD ERROR:", err); // keep this once

if (err instanceof ZodError){
return res.status(400).json({
message: "Validation failed",
errors: err.issues, // THIS IS THE KEY
});
}


return res.status (500).json({
 message: "Internal server error",
   });
  }
};

//this is a custom validation miidlewear that uses a zod schema to validate the incoming request body 
// if the data is valid the request proceed to the next controller else it will return a proper error