

function Hello(){

    const getName = (yourname) =>{
        return yourname ;
    }

    const name = "Using"
    const name1 = "codeing "

    return (
        <>
            <h1>Hello REACT {getName(name)}</h1>
            <h2>BABA {getName(name1)}</h2>
        </>
    )
}


export default Hello