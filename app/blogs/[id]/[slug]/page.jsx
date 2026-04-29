
export async function generateMetadata({params}){
const {slug}=await params;

    return{
        title:"Blog-"+slug,
        description: "read the blog about"+slug
    }

}

export default function Blog({ params, searchParams }) {
  console.log("blog page params:", params);
  console.log("blog page searchParams:", searchParams);

  const { id, slug } = params;

  return (
    <div>
      <h1>This is params and searchParams</h1>
      {/* <h2>ID: {id}</h2>
      <h2>Slug: {slug}</h2>
      <p>Query: {JSON.stringify(searchParams)}</p> */}
    </div>
  );
}


// export default async function Blog({ params, searchParams }) {
//   console.log("blog page params:",  await params);
//   console.log("blog page searchParams:", await searchParams);

//   const {id, data}= await params;
  
//   return (
//     <>
//       <div>
//         <h1>This is params and searchParams</h1>
//        <h1>this is {id}of the data{data}</h1>
//       </div>
//     </>
//   );
// }








// export default async function blog({params,searchParms}){
//     console.log('blog page params:', await params);
//     console.log('blog page searchparams:', await searchParms)
//     return(<> <div><h1>this is params and searchparams</h1></div></>)
// }


// import React from "react";

// const page=async({params})=>{
//     console.log(await params)
//     const {slug}=await params
//     return(
//         <div> <h1>this is a dynamic blog page{slug}</h1></div>
//     )
// }

// export default page