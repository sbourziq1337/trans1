file .env like this 
        
    JWT_SECRET=
    CLIENT_ID_INTRA=your-intra-id
    SECRET_INTRA=your-intra-secrite
    EMAIL_HOST=host-email
    EMAIL_PORT=2525
    EMAIL_USER=user
    EMAIL_PASS=password
    EMAIL=your-email

=> first if you want to run backend you need to run this command  `npx ts-node index.ts`

=> if you want to register you send to "http://localhost:3000/register"
and you need to send a json like :


    "username": "omar",
    "password" : "password",
    "email":  "omar@gmail.com"
    
server well return a json response if user and email correct :



    "id":1,
    "user":"omar"


=> if you want to login you send to http://localhost:3000/login
and need to send a json like :


    "username": "omar",
    "password" : "password",

server well return a json response if user and passwor correct :


   "message":"Login successful",
   "user":
   
    {  
    
        "id":1,
        "username":"omar",
        "avatar":"http://localhost:3000/image/avatar.png"
        
    }
    


=> if you want to /logout just you need to GET http://localhost:3000/logout
so the server well clear your token cockies


=> if you want to get your profile you need to get http://localhost:3000/me

server well return a json response :


    "id":1,
    "username":"omar",
    "email":"omar@gmail.com",
    "avatar":"http://localhost:3000/image/emage/avatar.png"


#frenids logic 

=> if you want to get a friands you need http://localhost:3000/user/friends

the server want te respons all your frands

=> if you want to POST a request friend you need to send to http://localhost:3000/user/friend-request
and you need to send a json {id } of your friend
so the server well response josnlike
         {message: "panding"}

=> if you want to accept a frined  you need to POST a request http://localhost:3000/user/accept-friend 
and need to send json like 

        "friend_id" : 123;

=> if you want to to blocked a friend you need to post request to http://localhost:3000/user/blocked
and send a json like
        "friend_id" : 2323

# Open Authorization
=>Open Authorization intra if you want to loging by intra just need to get http://localhost:3000/login/intra

the server well send you info of user

#  two factore authentication 
when you register  the two factore ir disabled if you want to enabled 

=> first you need to get http://localhost:300/api/email/setup 
the server well send you a request like this

        {
            "message":"check your email for the verification"
        }
=>xt you need to post to http://localhost/api/email/confirm
and need to send like
    {
        "twofa: 4737436
    }
the server well end you a response like 
    {
        message:"Two-factor authentication enabled"
    }
