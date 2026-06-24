class DbAPI {

    static pullALLRecordsLS() { // pulling list user
        let listUsers = JSON.parse(localStorage.getItem('listUsers')) || []
        return listUsers
    }

    static pullRecordLS() {  // pulling current user
        let currentUser= JSON.parse(localStorage.getItem('currentUser')) || null
        return currentUser
    }
    
    static addRecordLSList(newUser) { //adding record=(currentUser form) to LS listUsers
        let listUsers=DbAPI.pullALLRecordsLS()
        listUsers.push(newUser)
        localStorage.setItem('listUsers', JSON.stringify(listUsers))
    }

    static updateListUsersToLS(listUsers){ //update the listUsers in LS
        localStorage.setItem('listUsers', JSON.stringify(listUsers))
    }

    static updateCurrentUserToLS(currentUser){ //update the currentUser in LS
        localStorage.setItem('currentUser', JSON.stringify(currentUser))

    }

}