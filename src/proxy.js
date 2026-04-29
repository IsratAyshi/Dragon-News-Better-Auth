import dns from "node:dns/promises";
dns.setServers(["8.8.8.8", "8.8.4.4"]); //Because ekhaneo session use kora hoise
import { NextResponse } from "next/server";
import { auth } from "./lib/auth";
import { headers } from "next/headers";

// use proxy to restrict access or limit access to certain routes, like /admin or /dashboard. basically a middleware that handles the request

export async function proxy(request) {
    // config er matcher route gulo request hole ai function trigger hobe

    // console.log('request', request); //server terminal a print hobe

    //server component theke session info get korte chaile
    const session = await auth.api.getSession({
        headers: await headers()
    })
    console.log('session from server (proxy)', session);

    // const isLoggedIn = true;

    if (session) {   
        return NextResponse.next(); // request continue kore route a jete dibe
    }
    else {
        // alert('Please Login First');
        return NextResponse.redirect(new URL('/login', request.url));
        // return NextResponse.redirect(new URL('/login?message=Please Login First', request.url));
    }
}

//The matcher config allows you to filter Proxy to run on specific paths 
export const config = {
matcher: ['/career', '/news/:path*'],  //ai list er route gula akhon proxy er under ae, egular upor proxy function er condition gulo apply hobe. :path* means any dynamic path after /news,
}