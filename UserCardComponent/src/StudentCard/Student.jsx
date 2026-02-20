import React, { useState } from 'react'
import './card.css'
const Student = () => {
  const[imageUrl,setImageUrl]=useState('');
  const[username,setUsername]=useState('');
  const[userTitle,setUserTitle]=useState('');
  const[userMessage,setUserMessage]=useState('');
  const[showData,setShowData]=useState(false);

  //const[studentData,setStudentData]=useState(null);
  const [studentData, setStudentData] = useState([]);

  function urlHandler(e){
    let imgUrl=e.target.value;
    setImageUrl(imgUrl);
  }
  function userHandler(e){
    let nm=e.target.value;
    setUsername(nm);
  }
  function titleHandler(e){
    let title=e.target.value;
    setUserTitle(title);
  }
  function messageHandler(e){
    let mess=e.target.value;
    setUserMessage(mess);
  }
  function submitHandler(e){
    e.preventDefault();
    setShowData(true);
    setStudentData([
    ...studentData,
    {
      imageUrl,
      username,
      userTitle,
      userMessage,
    }
  ]);
    setImageUrl('')
    setUsername('');
    setUserTitle('');
    setUserMessage('');
  }
  return (
    <>
      
      <div className="inputForm">
        <h1>Student Card Component</h1>
        <form action="">
          <input type="text" placeholder='image URl' name='userImage' value={imageUrl} onChange={urlHandler}/>
          <br /><br />
          <input type="text" placeholder='UserName' name='username' value={username} onChange={userHandler}/>
          <br /><br />
          <input type="text" placeholder='Title' name='title' value={userTitle} onChange={titleHandler}/>
          <br /><br />
          <textarea  id="" placeholder='Enter Message' name='message' maxLength={100} value={userMessage} onChange={messageHandler}></textarea><br /><br />
          <button onClick={submitHandler}>Submit</button>
        </form>
      </div>
      <div className='users'>
        {
          studentData.map ((student, index)=> (
            <div className='userCard' key={index}>
            <img src={student.imageUrl} alt="" className='studentImage'/>
            <h2 className='studentName'>{student.username}</h2>
            <h2 className='studentRole'>{student.userTitle}</h2>
            <h3>{student.userMessage}</h3>
            </div>
          ))
        }
      </div>
    </>
  )
}

export default Student
