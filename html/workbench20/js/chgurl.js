function goTo(newUrl)
{ if( opener != null ){
    opener.location.href=newUrl;
    if(opener.focus != null) opener.focus();
  }else{
    changeTo(newUrl);
  }
}

function changeTo(newUrl)
{ window.location.href=newUrl;
}
