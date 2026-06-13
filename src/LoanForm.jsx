
import "./FormStyles.css"
import Modal from "./Modal"
// 1
import { useState } from "react"
export default function LoanForm(){
    // 2
    // loanInputs => for reed  => لعرض الاستيت ف اي مكان 
    // setLoanInputs => for write  => الفنكشن اللي بنغير ونعدل فيها 


        // 9 انشاء state => دي كدا لزرار ال submit عشان اربطها ب البوتن وعملتها مستقله مش ف الاستيت التاني عشان اعرف اتحكم اكتر . 

        // 11 منعملش استيت لعنصر مرتبط ب استيت تاني 
        // const [btnIsDisabled,setbtnIsDisabled]=useState(true);
    const [errorMassage,seterrorMassage] = useState(null);
    const [showModal, setshowModal] = useState(false);
    const [loanInputs , setLoanInputs] = useState({
        
        // 3 انشاء الاوبجكت 
        //  من غير مسافات ي حبيبي 
        // name: " ",  
        // phoneNumber:" ", 
        // age: " ",
        // isEmployee: false,
        // salaryRange:"",
        name:"",
        phoneNumber:"",
        age:""
        //  4 =. ربط الاستيت ب الانبوت اللي عندي  من ناجتيتين الاولي وهي الربط من حلال القراءة ال prop   او ما يسمي بالفاليو ,ومن ناحيه اخري من ناحيه ال كتابه من خلال الانتريبوت او on change  والكتابه  


    })

    function hendelFormSubmit(event){
        event.preventDefault()
        seterrorMassage(null);
        // alert("hello");
        //  هنا استرجت العمر من اللون فورم عشان استخدمه هنا 
        const {age , phoneNumber}=loanInputs;
        if (age < 18 || age > 100)
        {
            seterrorMassage("The age is not allowed");

        }else if(phoneNumber.length <10 || phoneNumber.length>12)
        {
        seterrorMassage("Phone Number Format Is Incorrect");

        }

        

        setshowModal(true);
        

        // if (loanInputs.name== ""){
        //     setbtnIsDisabled(true)
        // }else{
        //     setbtnIsDisabled(false)
        // }
    }
    const btnIsDisabled= loanInputs.name == "" ||
            loanInputs.phoneNumber== "" || 
            loanInputs.age== "" 

            //  عملت متغير عشان اغير واتحكم ف ال ui بتاع زرار ال submit وده بيخليني اقدر كنترول فيه بحيث طول ما كل مليان يبقي لونه بنك اول ما زرار يفضي يتحول ل جرااااي 



            //  هعملها ب الترني ابربيوتر اسهل واقصر بس هي نفس الحاج لو اتعملت ب ال if , else  
            // let btnClasses =""

            // if (btnIsDisabled){

            //     btnClasses="disabled"
            // }
            // else{
            //     btnClasses=""

            // }
            function handelDivClicked(){
                if (showModal)
              {
                setshowModal(false);

              } 



            }

    return(
        
        // background:"pink"
        <div 
        onClick={handelDivClicked}
        //  flex put her to center the form. 
        className="flex" 
        style={{flexDirection:"column"}}>

        <form id="loan-form"
        className="flex" 
        style={{flexDirection:"column"}}>

        <h1 style={{color:"white"}}>Loan Application Form</h1>

        {/* <h1 style={{color:"white"}}>Requesting a Loan </h1> */}
                {/* <h1 style={{color:"white"}}> Shahd Khair Hamed </h1> */}


        <hr></hr>
        <label>Name:</label>
        {/* 5 */}
        <input  value ={loanInputs.name} onChange={(event=>{
            setLoanInputs({...loanInputs,name: event.target.value})
        })}/>
        {/* معلومه عشان اغير الاوبجكت لازم انسخه واغير فيه لان مينفعش اغيره مباشرة من خلال الاسبرد اوبريتر  */}

        {/* value ={loanInputs.name} onChange={(event=>{
            setLoanInputs({...loanInputs,name: event.target.value})
        })
       طريقة الربط دي اللي بربط بيها الاستيت ب الانبوت 

        */}

        <label>PhoneNumber:</label>

        <input value={loanInputs.phoneNumber} onChange={(event=>{
            setLoanInputs({...loanInputs,phoneNumber: event.target.value})
})}/>

        <label>Age:</label>
        <input value={loanInputs.age} onChange={(event=>{
            setLoanInputs({...loanInputs,age : event.target.value})
        })} />

        <label style={{marginTop:"30px"}}>Are you an employee? </label>
        {/* 6 ليه حاله خاصه وهي ال 
        استخدم الخاصيه checked بتحدد الفاليو  بما ان مفيش الا حالتين بس ف هستخدم البولين تايب واديله قيمه مبدئيه اللي فولث 

        */}
        {/* 7 ركزي ف الاتشك  */}
        <input type="checkbox" checked={loanInputs.isEmployee}onChange={(event=>
            setLoanInputs({...loanInputs,isEmployee :event.target.checked})
        )} />

        <label style={{marginTop:"10px"}}>Salery</label>
        <select 
        value={loanInputs.salaryRange} onChange={(event)=>{
            setLoanInputs({...loanInputs,salaryRange :event.target.value})
        }}
        
        >

            <option>less than 1000$</option>
            <option>less than 2000$</option>
            <option>between 5000$ and 9000$</option>
            <option>less than 4000$</option>
            <option>less than 5000$</option>
            <option>less than 6000$</option>
            <option>above 200000$</option>

        </select>
        <button 
        // className="disabled"
        // btnClasses
        //  طريقه اخري تخلي الكود اكثر نظافه بس نفس الحاجه بدل حالات اف استخدم الترنري اوبريتر . 
        className={btnIsDisabled ? "disabled" : ""}

        // className={btnClasses}
        onClick={hendelFormSubmit}
        disabled={btnIsDisabled}
        

        //  disabled={false}
        // disabled={btnIsDisabled} 

        //  حطناهم ف متغير فوق عشان يكون هندل اكبر والكود مش كبير 
        //    disabled={loanInputs.name == "" ||
        //     loanInputs.phoneNumber== "" || 
        //     loanInputs.age== "" 
        
        // }  
            
            id="submit-loan-btn"> Submit</button>


           {/* <button onClick={()=>{
            alert("hello")

        }}

        //  disabled={false}
           disabled={btnIsDisabled}   id="submit-loan-btn">Submit</button> */}

        </form>
        <h3>Shahd Khair hamed </h3>
        {/* <Modal isVisable={true} /> */}
                <Modal errorMassage={errorMassage} isVisable={showModal} />

        </div>
    )
}