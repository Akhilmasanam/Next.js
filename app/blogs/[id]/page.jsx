export default async function blog({params,searchparms}){
    console.log('blog page params:', await params);
    console.log('blog page searchparams:', await searchparms)
    return
}