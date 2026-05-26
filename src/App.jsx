import {useState} from 'react'
import './App.scss'
import Modal from './components/Modal'
// import reactimg from './assets/react.svg'
// import { PiAcornDuotone } from "react-icons/pi";
// import Book from './components/Book'
// import MyComponent from './MyComponent'


function App() {
  // const name='mini'
  // let post="가산디지털단지 맛집"
  const [blog , setBlog] = useState(['가산디지털단지 맛집','강남 맛집','신림맛집','피자','콜라'])
  const [cnt,setCnt]=useState(0)
  const [modal,setModal] = useState(false)



  // const [message,setMessage] = useState('안녕')
  // const [isToggleOn,setIsToggleOn] = useState(true)
  // const [username,setUserName] = useState("")
  // const [message, setMessage] = useState("")
  // const [value, setValue] = useState('grape')
  // console.log(username)
  // function handleClick(){
  //   setIsToggleOn(() => !isToggleOn);아래랑 같음.함수로 정의하는 방법. 아래는 변수로 정의하는 방법
  // }
  // const handleClick = () => {
  //   setIsToggleOn(() => !isToggleOn);
  // }
  // const onChangeUsername = (e) => {setUserName(e.target.value)}
  // const onChangeMessage = (e) => {setMessage(e.target.value)}
  // const onClickbtn = () => {
  //   // console.log(username + ':' + message)
  //   console.log(`${username} : ${message}`)
  // }
  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   alert('선택한 과일:' + value)
  // }

  return (
    // <>
    //   <h1>ㅇㄻㅇㄴㅇㄹ</h1>
    //   <h2 className='aaa'>내일은 주말!야호</h2>
    //   <ul>
    //     <li><a href="#">react</a></li>
    //     <li><a href="#">css</a></li>
    //     <li><a href="#">js</a></li>
    //   </ul>
    //   <img src={reactimg} alt="" />
    //   <img src="/img/hero.png" alt="" />
    //   <h3>{name}안녕!!</h3>
    //   <h4>자바스크립트 코드는 {}안에 넣어서 사용해야한다</h4>
    //   {/* {
    //     name=='mini' ? (<h2> 미니 반가워</h2>) : (<h2>미니가 아니네</h2>)
    //   } */}


    //   {/* {
    //     name=='mini' ? (<h2> 미니 반가워</h2>) : null
    //   } 밑에꺼랑 동일*/}
    //   {
    //     name=='mini' && (<h2> 미니 반가워</h2>)
    //   }
    //   <Book name="처음 만나는 리액트" numOfpage={500}/>
    //   <Book name="디자인좋아요" numOfpage={400}/>
    //   <Book name="알고싶은 리액트" numOfpage={320}/>
    // </>
  <div className='App'>
    <div className='black-nav'>
      <h4>블로그 만들거예요</h4>
    </div>
    <button onClick={()=>{
      let copy=[...blog];
      copy[0] = '구로맛집';
      setBlog(copy)
    }}>
      글수정
    </button>
    <div className='list'>
      {/* <h4 style={{fontSize:'18px'}}>{post}</h4>
      <MyComponent name="리액트" a="바보"/> */}
      <h4>{blog[0]} <span onClick={()=>{setCnt(cnt+1)}}>💖</span>{cnt}</h4>
      <h4>글제목</h4>
      <p>5월 26일 발행</p>








      {/* <button onClick={handleClick}>
        {isToggleOn ? "켜짐" : "꺼짐"}
      </button> <br />
      <input type="text" placeholder='사용자명' value={username} onChange={onChangeUsername}/>
      <input type="text" placeholder='아무거나 입력해보세요' value={message} onChange={onChangeMessage}/>
      <button onClick={onClickbtn}>확인</button>
      <hr />
      <form onSubmit={handleSubmit}>
        <label>
          과일을 선택해주세요 : 
          <select value={value} onChange={(e) => {setValue(e.target.value)}}>
            <option value="apple">사과</option>
            <option value="banana">바나나</option>
            <option value="grape">포도</option>
            <option value="watermelon">수박</option>
          </select>
        </label>
        <button type="submit">제출</button>
      </form> */}


    </div>
    <div className='list'>
      <h4>{blog[1]}</h4>
      <h4>글제목</h4>
      <p>5월 26일 발행</p>
    </div>
    <div className='list'>
      <h4>{blog[2]}</h4>
      <h4 onClick={()=>{setModal(!modal)}}>글제목</h4>
      <p>5월 26일 발행</p>
    </div>
    {
      modal==true ? <Modal/> : null
    }
    {
      blog.map(function(a){
        return (
          <div className='list'>
          <h4>{[a]}</h4>
          <h4 onClick={()=>{setModal(!modal)}}>글제목</h4>
          <p>5월 26일 발행</p>
        </div>
        )

      })
    }


    {/* <button onClick={()=>setMessage('어서오세요')}>입장</button>
    <button onClick={()=>setMessage('안녕히가세요')}>퇴장</button>
    <h2>{message}</h2> */}
  </div>
  
  )                            
}

export default App
