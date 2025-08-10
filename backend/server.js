require("dotenv").config();
const app = require("./src/app"); 
const { createServer } = require("http");
const { Server } = require("socket.io");
const generateResponse = require("./src/service/ai.service");
const { text } = require('stream/consumers');

const httpServer = createServer(app);
const io = new Server(httpServer, { 
  cors:"https://localhost:5173",
 });

const chatHistory = [
]

io.on("connection", (socket) => {
  console.log("A user is connected ");
  
  socket.on("disconnect", () => {
    console.log("A user is disconnected ");
    
  });

  // socket.on("messege",(data)=>{
  //   console.log("Messege received ");
  //   console.log(data);
  // })
  
  socket.on("ai-message",async(data)=>{
    console.log("recived AI message" , data.prompt);
    
    chatHistory.push({
      role:"user",
      parts:[{ text:data.prompt }]
    })

   const response = await generateResponse(chatHistory);

    chatHistory.push({
      role:"model",
      parts:[{ text:response }]
    });

   socket.emit("ai-message-response",response) // changed gpt 
  });


});



httpServer.listen(3000, ()=>{
    console.log("Server is running on port 3000");
})