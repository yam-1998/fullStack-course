class Network {
   
    static send( xhr ,method ,url, body){  //method= typeRequest ,url ,body=data
        Server.networkRequest(xhr, method ,url, body)
        
    }
    static receive( xhr, data){
        xhr.responseText=data
    }
}