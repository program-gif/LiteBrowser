function go(){
    let url=document.getElementById("url").value;

    if(!url.startsWith("https://")){
        url="https://"+url;
    }

    alert("Opening: "+url);
}
