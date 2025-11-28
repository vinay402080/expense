import ChatInput from "./Components/ChatInput";
import ChatBlock from "./Components/ChatBlock";

function App() {
  const chatmsg = [
        {
            msg : "hello bot ?",
            snd : "user"
        },
         {
            msg : "Hi user how can i help you",
            snd : "robot"
        },
         {
            msg : "what is your version",
            snd : "user"
        },
         {
            msg : "version 2.0",
            snd : "robot"
        }
    ];

    const chatcomponent = chatmsg.map((cht)=>{
        return(
            <ChatBlock
                msg = {cht.msg}
                snd = {cht.snd}
            />
        );
    });
    function sendMessage(){
      
    }
  return (
    <>
      <ChatInput/> <button onClick={sendMessage}>Send Message</button>
      {chatcomponent}
      
    </>
    
  );
}

export default App;
