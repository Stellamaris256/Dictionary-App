import React from 'react'

const WORDS_FAVORITED = [

]
export default function Favourite() {
  return (
    <main>
      <div>
        Favourite
      </div>

      
      {
        WORDS_FAVORITED.map(word, index=> (
        <p key={index}>{word}</p>))

      }
    </main>
  )
}
