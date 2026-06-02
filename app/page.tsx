"use client"

import { useState } from "react"

export default function Home() {

  const [message,setMessage]=useState("")
  const [answer,setAnswer]=useState("")

  const askAI=async()=>{

    console.log("버튼 클릭됨")

    const res=await fetch(
      "/api/chat",
      {
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify({
          message
        })
      }
    )

    const data=await res.json()

    setAnswer(data.answer)
  }

  return (

    <main className="p-10">

      <h1 className="text-3xl font-bold">

        SemiCareer AI

      </h1>

      <p className="mt-2">

        반도체 취업지원 챗봇

      </p>

      <textarea

        className="border p-3 w-full mt-5"

        rows={5}

        value={message}

        onChange={(e)=>
          setMessage(e.target.value)
        }

      />

      <button

        onClick={askAI}

        className="bg-blue-500 text-white px-4 py-2 mt-3"

      >

        질문하기

      </button>

      <div

        className="border p-5 mt-5"

      >

        {answer}

      </div>

    </main>
  )
}