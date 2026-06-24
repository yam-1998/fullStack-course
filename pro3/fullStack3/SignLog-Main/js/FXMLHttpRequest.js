class FXMLHttpRequest {
    
  constructor(method=null , url=null) { // typeRequest=mathod
    this.method = method
    this.url = url
    this.responseText=null
  }

  open(method, url) {
    this.method = method
    this.url = url
    this.responseText=null
  }

  send(body=null){  //body is the data that been send from the client  
    Network.send(this,this.method,this.url,body)
  }
}