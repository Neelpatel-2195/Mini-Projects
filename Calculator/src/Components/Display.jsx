import style from './Display.module.css'

function Display({displayValue}) {


    return( 
        <>
        <input type="text" className={style.input} value={displayValue} readOnly></input>
        </>
    )
}

export default Display;