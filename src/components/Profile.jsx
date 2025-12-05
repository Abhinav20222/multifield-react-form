//     // import React from 'react'
//     // import '../styles/profile.css';
    
//     // const Profile = ({ props }) => {
//     //     console.log(props.person.name);
        
//     // return (
//     //     <div className='main'>
//     //         <h1>My contacts</h1>
//     //         <div>
//     //         <h4>Name: {person.name}</h4>
//     //             <img src={person.img} alt={person.name} height="200" width="250"/>
//     //         <div>
//     //             <h4>Phone: 123-456-7890</h4>
//     //             <h4>Email: abhinav@example.com</h4>
//     //         </div>
//     //         </div>
//     //     </div>
//     // )
//     // }

//     // export default Profile



// import '../styles/profile.css';

// const Profile = ({ person }) => {   // FIXED: use person instead of props
//     console.log(person.name);

//     return (
//         <div className='main'>
//             <h1>My contacts</h1>
//             <div>
//                 <h4>Name: {person.name}</h4>
//                 <img src={person.img} alt={person.name} height="200" width="250"/>
//                 <div>
//                     <h4>Phone: {person.phone}</h4>
//                     <h4>Email: {person.email}</h4>
//                 </div>
//             </div>
//         </div>
//     )
// }

// export default Profile;

import '../styles/profile.css';

const Profile = ({ person }) => {
  console.log(person.name);

  return (
    <div className="main">
      <h1>My contacts</h1>

      <div>
        <h4>Name: {person.name}</h4>

        <img 
          src={person.img} 
          alt={person.name} 
          height="200" 
          width="250"
        />

        <div>
          <h4>Phone: {person.phone}</h4>
          <h4>Email: {person.email}</h4>
        </div>
      </div>
    </div>
  );
};

export default Profile;

