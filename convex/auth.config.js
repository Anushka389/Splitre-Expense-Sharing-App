// Add at the top of convex/auth.config.js
//import 'dotenv/config'; // or require('dotenv').config();
// console.log("JWT TEMPLATE:", process.env.CLERK_JWT_TEMPLATE_ID);
// console.log("JWT ISSUER:", process.env.CLERK_JWT_ISSUER_DOMAIN);
// export default {
  // providers: [
    // {
      // domain: process.env.CLERK_JWT_ISSUER_DOMAIN,
      // applicationID: process.env.CLERK_JWT_TEMPLATE_ID,
    // },
  // ],
// };
// 


//import { clerkProvider } from "convex-dev/clerk";


//import { clerk } from "@convex-dev/clerk";
//import { Auth } from "convex/server";

//export const auth = Auth.fromProvider(clerk());


// import { convexAuth } from "@convex-dev/auth/server";
// import { ClerkProvider } from "@convex-dev/auth";
// 
// export default convexAuth({
  // providers: [
    // ClerkProvider({
      // issuer: process.env.CLERK_JWT_ISSUER_DOMAIN,
      // applicationID: process.env.CLERK_JWT_TEMPLATE_ID,
    // }),
  // ],
// });
// 
// 
// 







import { ClerkProvider } from "@convex-dev/auth/clerk";

export default {
  providers: [
    ClerkProvider({
      // 👇 Issuer is your Clerk domain
      issuer: process.env.CLERK_JWT_ISSUER_DOMAIN,

      // 👇 applicationID is the JWT template ID you created in Clerk
      applicationID: process.env.CLERK_JWT_TEMPLATE_ID,
    }),
  ],
};



