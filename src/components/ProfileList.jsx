// import React from "react";
// import Profile from "./Profile.jsx";
// import contacts from "../data/Contacts.js";




// function ProfileList() {
//     console.log(contacts);
//   return (
//     <div>Profilelist</div>
//   )
// }

// export default ProfileList
import React from "react";
import Profile from "./Profile.jsx";
import contacts from "../data/Contacts.js";

function ProfileList() {
  return (
    <>
      {contacts.map((person) => (
        <Profile key={person.id} person={person} />
      ))}
    </>
  );
}

export default ProfileList;
