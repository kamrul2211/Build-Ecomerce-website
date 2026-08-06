function valid() {
    let email = document.getElementById("getEmail").value;
    let number = document.getElementById("getNumber").value;
    let address = document.getElementById("getAddress").value;

    if (email == "" || number == "" || address == "") {
        alert("field is empty")
        return

    }
    else {
        alert("Login Successfull")
    }

}