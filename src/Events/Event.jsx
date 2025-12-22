export default function Event() {
    const handelClick = () => {
        alert("ok")
    }
    return <div>
        <button onClick={handelClick}>
            click
        </button>
    </div>
}