 import React from 'react'
 import Section2 from './components/Section2/Section2'
 import Section1 from './components/Section1/Section1'
 const App = () => {

  const users =[
    {img :'https://i.pinimg.com/736x/71/79/74/7179745d61743f7884b8628cb409863b.jpg ',
      intro:' ',
      color:"pink",
      tag: 'Satisfied'
    },
    {
      img :'https://i.pinimg.com/1200x/06/b6/e9/06b6e933028bf69475c585c2fe7edbfe.jpg ',
      intro:' ',
      color:"lightgreen",
      tag: 'UnderServed'
    },
    {
      img :'https://i.pinimg.com/1200x/84/f8/72/84f872cff39f9810c5660287111c8a5e.jpg ',
      intro:' ',
      color:"royalblue",
      tag: 'Underbanked'
    }
  ]
  return (
       <div>
        <Section1 users={users} />
        <Section2 />
       </div>
  )
 }
 export default App ;