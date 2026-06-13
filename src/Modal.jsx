
import "./FormStyles.css"
export default function Modal({isVisable, errorMassage=null}){
    
        if(isVisable)
            
            {
                return(

                <div id="modal">
                <div id="modal-content">
                {/* <h1 style={{color:"green"}}>The Form Has Been Submitted Successfully</h1> */}
                <h1 style={{color:errorMassage? "red": "green"}}>
                    {errorMassage != null ? errorMassage :"The Form Has Been Submitted Successfully"}
                </h1>


            </div>
        </div>
    );

        } 
        else{
            // <div></div>
            return (<></>)
        }
 
}