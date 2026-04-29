// import dns from "node:dns";


import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";

const client = new MongoClient(process.env.MONGO_URI); // mongodb connection string
const db = client.db("dragon-news");

export const auth = betterAuth({
    database: mongodbAdapter(
        db, {client}
    ),

    emailAndPassword: { 
        enabled: true, 
    },

    // socialProviders: {       // as string for typesctipt
    //     google: { 
    //         clientId: process.env.GOOGLE_CLIENT_ID as string, 
    //         clientSecret: process.env.GOOGLE_CLIENT_SECRET as string, 
    //     }, 
    // },

    socialProviders: {
        google: { 
            clientId: process.env.GOOGLE_CLIENT_ID, 
            clientSecret: process.env.GOOGLE_CLIENT_SECRET, 
        }, 

        github: { 
            clientId: process.env.GITHUB_CLIENT_ID, 
            clientSecret: process.env.GITHUB_CLIENT_SECRET, 
        }, 
    },
}); 