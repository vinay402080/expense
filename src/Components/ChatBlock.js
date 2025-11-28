import robot from "../assets/robot.png";
import user from "../assets/user.png"

function ChatBlock(props){

    if(props.snd === "robot"){
        return(
            <>
                <img src = {robot} width={20}/>
                <p1>{props.msg}</p1>
            </>
        );
    }
    return (
        <>
          <div>
            <p1>{props.msg}</p1>
            <img src = {user} width={20}/>
          </div>
        </>
        
    );
}
export default ChatBlock;