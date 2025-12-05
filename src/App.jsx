import React from 'react';
import RegistrationForm from './components/RegistrationForm';
import Hero from './components/Hero';

function App() {

  const person1 = {
    name: "Osheen",
    img: "https://images.pexels.com/photos/17980688/pexels-photo-17980688.jpeg",
    phone: 121323232,
    email: "osheen@gmail.com"
  }

  const person2 = {
    name: "Angel",
    img: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg",
    phone: 9876543210,
    email: "angel@gmail.com"
  }

   const person3 = {
    name: "Varsha",
    img: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
    phone: 955556660,
    email: "varsha@gmail.com"
  }



  return (
    <>
      {/* <Greeting text="kottayam" />
      <Greeting text="Alappuzha" />
      <Greeting text="Rit" />
      <Greeting /> */}

      {/* <h1 style={{ color: 'black', backgroundColor: 'green' }}>
        Section 1
      </h1> */}

      {/* <Welcome /> */}
      {/* <Tasks/> */}
      {/* <Events/> */}
       {/* <div>
      <Counter size={3} />
    </div> */}
{/* <Users /> */}
  {/* <h1 class="text-3xl font-bold underline">
    Hello world!
  </h1> */}
   {/* <SimpleForm />  */}
     <RegistrationForm />  
{/* <ProfileList /> */}
      {/* Passing both persons 
      <Profile person={person1} />
      <Profile person={person2} />
      <Profile person={person3} />*/}
      {/* <Hero /> */}
    </>
    
  );
}

export default App;