import {useState} from 'react'
import './App.scss'
// import reactimg from './assets/react.svg'
// import { PiAcornDuotone } from "react-icons/pi";
// import Book from './components/Book'
import MyComponent from './MyComponent'


function App() {
  // const name='mini'
  let post="가산디지털단지 맛집"
  const [message,setMessage] = useState('안녕')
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
    <div className='blogBody'>
      <h4 style={{fontSize:'18px'}}>{post}</h4>

      <MyComponent name="리액트" a="바보"/>
    </div>
    <button onClick={()=>setMessage('어서오세요')}>입장</button>
    <button onClick={()=>setMessage('안녕히가세요')}>퇴장</button>
    <h2>{message}</h2>
    <p>dfafdasf</p>
  </div>
  
  )                            
}

export default App
