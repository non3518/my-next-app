"use client"
import {useState, useEffect} from "react"
import React from "react"

export default function CounterPage() {
    const [count, setCount] = useState(0)

    //Auto Counter up every 0.75 sec
    useEffect (() => {
        const interval = setInterval(() => {
            setCount((prevCount) => prevCount + 1)
        }, 750)
        return () => clearInterval(interval)
    })

    return (
        <>
            <h1 className="text-3xl">Counter Page</h1>
            <h2 className="text-5xl">{count}</h2>
            <button className="border p-2 rounded bg-blue-500 text-white hover:bg-blue-100 cursor-pointer" onClick={() => setCount(count+1)}>
                Counter Up
            </button>
            <button className="border p-2 rounded bg-red-500 text-white hover:bg-red-100 cursor-pointer" onClick={() => setCount(count-1)}>
                Counter Down
            </button>
        </>
    )
}