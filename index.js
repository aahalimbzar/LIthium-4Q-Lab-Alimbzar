function validateForm(){
    let name = document.forms["index"]["name"].value;
     document.forms["index"]["name"].value = name.trim();
    if (name.trim()===""){
        alert("Name is required!");
        return false;
    }
    return true;
}