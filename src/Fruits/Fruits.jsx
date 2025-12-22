import React from 'react'

export default function Fruits({ fruits }) {
    const FruitsData = () => {
        return fruits.map((value) => {
            return <li>
                {value}
            </li>
        })
    }

    return (
        <>
            <h1>Fruits</h1>
            <ul>
                {FruitsData()}
            </ul>
        </>
    )
}
