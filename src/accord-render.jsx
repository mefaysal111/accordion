function AccordRender({accord,onClick,acc,index}){
    return(
        <>
     <div className="accordion-item">
                    <button className={`accord-button ${accord===index?"active":""}`} onClick={onClick}>
                        {acc.title}
                    </button>
                    <div
            className={`accordion-content ${
             accord === index ? "open" : ""
            }`}
          >
            <p>{acc.content}</p>
          </div>
                </div>
                
            
            </>
    )
}
export default AccordRender;