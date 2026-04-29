import Link from "next/link";

export default function contacts(){
    return(
        <>
        <h1>this is a contact page</h1>
        <a href="/about">about</a>
        <Link href="/about">go to about page</Link>
        </>
    )
}