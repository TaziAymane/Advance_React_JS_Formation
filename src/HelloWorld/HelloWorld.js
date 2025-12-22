export default function HelloWorld({name}){
    // console.log(props.name);
    const age = 9 ;
    return(
        <div>
            Hello { name } you are  {age >= 18 ? "Adult" : "Minor"}
        </div>
    )
}
