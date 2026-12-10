import { NextResponse, NextRequest } from "next/server";
import { posts } from "@/lib/mock-data";

export function GET(requset: NextRequest) {
  const searchPharams = requset.nextUrl.searchParams;
  const category = searchPharams.get("category");
  const search = searchPharams.get("search");

  let result=[...posts]

  if(category){result=result.filter((post)=>{
    post.category === category
  })}

  if(search){
    result= result.filter((post)=>{
        post.title.toLowerCase().includes(search.toLowerCase())
    }) 
  }



  return NextResponse.json(result);
}
