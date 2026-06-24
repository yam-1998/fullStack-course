class Server{

    static networkRequest( xhr, method ,url, body){ //method= typeRequest ,url ,body=data
        const arr = url.split("/") //method= "my.url.com/currentUser" , method= "my.url.com/listUsers" 
        switch(method) {  
            case "GET":
                if (arr[1] === "currentUser" ){
                    Server.pullRecord(xhr)
                 }
                else {
                  if (arr[1] === "listUsers" ){
                     Server.pullALLRecords(xhr)
                  }
                }
                break

            case "POST":    //POST= adding a new record (user)
                if (arr[1] === "listUsers" ){ 
                    Server.addRecordToLC(body)
                }
                else {  //need to add a new contact to the currentUser and update the list user too
                    Server.addtoCurrentUser(body)  // body = the new contact to add to the currentUser
                }
                
                break

            case "PUT":    // PUT = Update an existing record
                if (arr[1] === "currentUser" ){   //method= "my.url.com/currentUser/tel" 
                    if (arr.length === 3){
                        Server.updateCurrentUser(arr[2],body)  // body = person after edit
                    }
                    else {  // user loged in and need the currentUser updated
                        Server.updateTheCurrentUser(body) // body is the user that need to be updated to the currentUser
                    }
                }
                else {
                  if (arr[1] === "listUsers"){
                    Server.updateListUsers(body)
                  }
                }
                break

            case "DELETE":  // DELETE = Deleting an existing one of the contacts
                if (arr[1] === "currentUser" ){  //method= "my.url.com/currentUser/tel" 
                    Server.deleteFromCurrentUser(xhr,arr[2])
                }
                else {
                  if (arr[1] === "listUsers" ){
                    Server.updateListUsers(xhr,body)
                  }
                }
                break
            default:
                console.log(`the type request: ${xhr} from url: ${url} had a problem and not excute`)    
        }
    }

    static addRecordToLC(newUser){ //add a new user to listUsers and to the currentUser 
        DbAPI.addRecordLSList(newUser) 
        DbAPI.updateCurrentUserToLS(newUser)
    }
    
    static addtoCurrentUser(newContact){ // need to add a new contact to the currentUser and update the list user too
        let currentUser = DbAPI.pullRecordLS()
        currentUser.contacts.push(newContact)  //מכניס את הרשומה לתוך האובייקט הפנימי
        DbAPI.updateCurrentUserToLS(currentUser) //אחרי שהאובייקט קונטקטס מעודכן נכניס ללוקאל מחדש את האובייקט כולו שידרוס את הקודם
        let indexList = Server.findIndexNumId();
        let listUsers= DbAPI.pullALLRecordsLS()
        if (indexList > -1){
            listUsers[indexList] = currentUser
            DbAPI.updateListUsersToLS(listUsers)
        }
    }
    
    static pullALLRecords(xhr){  // pulling list user
        Network.receive(xhr,  DbAPI.pullALLRecordsLS()) 
    }

    static pullRecord(xhr){ // pulling current user
        Network.receive(xhr,  DbAPI.pullRecordLS())
    }
   
    static updateListUsers(currentUser){ // the fuction get updated currentUser and need to update the listUsers in LC too
        let index = Server.findIndexNumId()
        if (index > -1){
            let listUsers= DbAPI.pullALLRecordsLS()
            listUsers[index] = currentUser;
            DbAPI.updateListUsersToLC(listUsers)
        }
    }
    
    static updateTheCurrentUser(body) { // user loged in and need the currentUser updated
        DbAPI.updateCurrentUserToLS(body)   // body is the user that need to be updated to the currentUser
    } 

    static updateCurrentUser(tel, person){ // Update an existing  ,  person= person from contacts after edit
        let indexContacts = Server.findIndexTel(tel)
        let currentUser = DbAPI.pullRecordLS()
        currentUser.contacts[indexContacts] = person //מכניס את הרשומה לתוך האובייקט הפנימי
        DbAPI.updateCurrentUserToLS(currentUser) //אחרי שהאובייקט קונטקטס מעודכן נכניס ללוקאל מחדש את האובייקט כולו שידרוס את הקודם
        let indexList = Server.findIndexNumId();
        let listUsers= DbAPI.pullALLRecordsLS()
        if (indexList > -1){
            listUsers[indexList] = currentUser
            DbAPI.updateListUsersToLS(listUsers)
        }
    }
    
    static deleteFromCurrentUser(xhr, tel){  //Deleting an existing one of the contacts
        let indexContacts = Server.findIndexTel(tel)
        if(indexContacts === -1){
            Network.receive(xhr,"NOT FOUND")
        }
        else{
            let currentUser = DbAPI.pullRecordLS()
            let tmp = currentUser.contacts.splice(indexContacts, indexContacts)
            DbAPI.updateCurrentUserToLS(currentUser)
            let indexList = Server.findIndexNumId()
            let listUsers= DbAPI.pullALLRecordsLS()
            if (indexList > -1){
                listUsers[indexList] = currentUser;
                DbAPI.updateListUsersToLS(listUsers)
            }
        }
    }

    static findIndexNumId(){
        let currentUser = DbAPI.pullRecordLS()
        const id = currentUser.numId;
        let listUsers= DbAPI.pullALLRecordsLS()
        if(listUsers!==[])
        {
            for (let index = 0; index < listUsers.length; index++) 
                if (listUsers[index]["numId"] === id)
                    return index   
        }
        return -1
    }
    static findIndexTel(telToEdit){
        let currentUser = DbAPI.pullRecordLS()
        for (let index = 0; index < currentUser.contacts.length; index++) {
            if (currentUser.contacts[index].telC === telToEdit)
            return index 
        }
        return -1
    }
    
}