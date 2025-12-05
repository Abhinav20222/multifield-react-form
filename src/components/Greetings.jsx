import '../styles/Greetings.css';
const Greetings = ({text}) => {
  const hour = new Date().getHours();

 
  let message;

  if (hour < 12) {
    message = "Good Morning";
  } else if (hour < 17) {
    message = "Good Afternoon";
  } else {
    message = "Good Evening";
  }

  return (
    <>
      <center><h2>Greetings! {text} - {message}</h2>
     <img src="messi.jpg" alt="Greetings" width="200" height="250"/></center>
    </>
  )
  }
export default Greetings;