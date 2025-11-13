import { NextResponse } from 'next/server'
 
export async function POST(request) {
  let res = await request.json()
  console.log("data", res)
  return NextResponse.json({ success: true, res })
}