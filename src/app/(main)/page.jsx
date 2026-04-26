
import { redirect } from "next/navigation";

// as homepage and categorypage ui is same, so we can just redirect to category page, with a category id 

const default_Category_Id = '08';

export default async function Home() {

  redirect(`/category/${default_Category_Id}`);
}  
