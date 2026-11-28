import { ImageResponse } from "next/og";
export const runtime="edge";
export async function GET(_request:Request,{params}:{params:Promise<{size:string}>}){const {size}=await params;if(size!=="192"&&size!=="512")return new Response("Not found",{status:404});const n=Number(size);return new ImageResponse(<div style={{width:"100%",height:"100%",display:"flex",alignItems:"center",justifyContent:"center",background:"#ff846f",color:"white",fontSize:n*.65,fontWeight:800}}>K</div>,{width:n,height:n});}
