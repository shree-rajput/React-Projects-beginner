import React from 'react'


const MapLoops = () => {
    const userData = [
        {
        name : 'Shree',
        age : 20 ,
        id :1 

        },{
        name : 'haryy',
        age : 30 ,
        id :2
        } , {
        name : 'abhii',
        age : 25 ,
        id :3
        }
    ]
  return (
    <div>
      <h1>Reuse component in Loop</h1>
      {
      userData.map((user) => (
      <div key={user.id}>
       {user.id +" "} 
       {user.name + " "}
       {user.age}
      </div>
      ))
    }
    </div>
  )
}

export default MapLoops
