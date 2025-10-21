function input()
{
    let title=prompt("Enter the title : ");
    let cName=prompt("Enter the channel name");
    let views=prompt("Enter the number of views");
    let monthsOld=prompt("Enter how many months old is the video");
    let duration=prompt("Enter the duration of the video");
    let thumbnail=prompt("Enter the link of the thumbnail");
    createCard(title, cName, views, monthsOld, duration, thumbnail);
}
function createCard(title, cName, views, monthsOld, duration, thumbnail)
{
    const dur=document.querySelector(".duration");
    const tit=document.querySelector(".title");
    const info=document.querySelector(".info");
    const image=document.querySelector(".image");
    tit.innerText = `${title}`;
    dur.innerText = `${duration}`;
    if(views>=10**3 && views<10**6)
    {
        views=`${Math.floor(views/10**3)}K`;
    }
    else if(views>=10**6 && views<=10**9)
    {
        views=`${Math.floor(views/10**6)}M`;
    }
    else if(views>=10**9 && views<=10**12)
    {
        views=`${Math.floor(views/10**9)}B`;
    }
    info.innerText = `${cName} . ${views} views . ${monthsOld} months ago`;
    image.src=`${thumbnail}`;
}
