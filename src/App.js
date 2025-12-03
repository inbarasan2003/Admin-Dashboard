// import 'bootstrap/dist/css/bootstrap.min.css';
import { CiUser } from "react-icons/ci";
import { MdOutlineMessage } from "react-icons/md";
 import { CiLogin } from "react-icons/ci";
 import { MdOutlineMail } from "react-icons/md";
 import { RiReservedLine } from "react-icons/ri";
 import { MdKey } from "react-icons/md";
 import { IoMdContacts } from "react-icons/io";
 import { FaCar } from "react-icons/fa";
 import { FaDisplay } from "react-icons/fa6";
 import { MdOutlineAppsOutage } from "react-icons/md";
import { BiSolidWidget } from "react-icons/bi";
import { MdViewQuilt } from "react-icons/md";
import { FaWpforms } from "react-icons/fa";
import { MdDashboard } from "react-icons/md";
import { IoMdMenu } from "react-icons/io";
import { CiSearch } from "react-icons/ci";
import { FaBell } from "react-icons/fa";
// import { MdOutlineMail } from "react-icons/md";
import { MdHome } from "react-icons/md";
import { IoSettingsOutline } from "react-icons/io5";
import { MdOutlineBroadcastOnHome } from "react-icons/md";
import { FaShoppingBag } from "react-icons/fa";
import { FaPhoneVolume } from "react-icons/fa6";
import { AiFillDollarCircle } from "react-icons/ai";
import { FaUser } from "react-icons/fa";
import { MdEmail } from "react-icons/md";
import { BiSolidMessageSquareCheck } from "react-icons/bi";
import { IoWarning } from "react-icons/io5";
import { GiSpellBook } from "react-icons/gi";
import { IoMapSharp } from "react-icons/io5";
import { FaChartPie } from "react-icons/fa6";
import { GrMultiple } from "react-icons/gr";
import { TbIconsFilled } from "react-icons/tb";
import React, { useState } from "react";
import { Chart } from "react-google-charts";
//pop-up
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";



//main-3 Chart:
import { AreaChart, Area, Legend } from "recharts";


// import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

const datas = [
  {id:1, name:'Arun',checkIn:'23-11-2025',checkout:'27-11-2025',status:'Paid',phNumber:'7836763456',roomType:'Single'},
  {id:2, name:'Bala',checkIn:'12-10-2025',checkout:'16-10-2025',status:'UnPaid',phNumber:'7857834647',roomType:'Double'},
  {id:3, name:'Chandru',checkIn:'08-11-2025',checkout:'13-11-2025',status:'UnPaid',phNumber:'8763648577',roomType:'Suite'},
  {id:4, name:'Mani',checkIn:'28-10-2025',checkout:'29-10-2025',status:'Paid',phNumber:'9846563674',roomType:'Double'},
  {id:5, name:'Sanajy',checkIn:'02-11-2025',checkout:'06-11-2025',status:'Paid',phNumber:'8973656356',roomType:'Delux'},
  {id:6, name:'Siva',checkIn:'29-11-2025',checkout:'01-12-2025',status:'Paid',phNumber:'96346734556',roomType:'Suite'},
  {id:7, name:'Sathish',checkIn:'21-10-2025',checkout:'27-10-2025',status:'Paid',phNumber:'73654793007',roomType:'Single'},
  {id:8, name:'Sarath',checkIn:'25-11-2025',checkout:'25-12-2025',status:'Paid',phNumber:'90787489090',roomType:'Delux'},
];


const data1 = [
  { name: "Apr", value: 20 },
  { name: "May", value: 45 },
  { name: "Jun", value: 35 },
  { name: "Jul", value: 60 },
  { name: "Aug", value: 50 },
  { name: "Sep", value: 70 },
];




//  const data5 = [
//     ["Task", "Hours per Day"],
//     ["Work", 9],
//     ["Eat", 2],
//     ["Commute", 2],
//     ["Watch TV", 2],
//     ["Sleep", 7],
//   ];

//   const options = {
//     title: "My Daily Activities",
//   };
export default function App(){


const data = [
  ["Month", "Sales", "Expenses"],
  ["April", 1000, 400],
  ["June", 1170, 460],
  ["Augest", 660, 1120],
  ["November", 1030, 540],
];

// Material chart options
const options = {
  chart: {
    title: "Company Performance",
    subtitle: "Sales and Expenses over the Years",
  },
};
  const[user,setuser]=useState(datas)
  const[edit,setedit]=useState(null)
  const[form,setform]=useState({})

function startEdit(user){
  setedit(user.id)
  setform({...user});
}

function cancelEdit(){
  setedit(null)
  setform({})
}

function handleChange(e){
  const name = e.target.name;
  const value = e.target.value;
  setform(prev=>({...prev,[name]:value}))
}

function deleteBook(id){
   if (!window.confirm("Delete this booking?")) return;
    setuser(prev => prev.filter(b => b.id !== id));
    if (edit === id) cancelEdit();
}


function saveEdit(){
  if(!form.name || !form.checkIn || !form.checkout){
    alert('Please fill Name,Check-in and Check-out.')
    return
  }
  setuser(prev => prev.map(item => (item.id === edit ? {...item,...form} :item)))
  setedit(null)
  setform({})
}

  return(
    <>
    <div className="main-grid">


      <nav className="nav-bar">
  <div className="ggh">
    <IoMdMenu className="kk" />
    <input type="search" placeholder="Type here..." />
  </div>

  <div className="nn">
    <div className="icon-badge">
      <FaBell />
      <span className="alert-dot"></span>
    </div>

    <div className="icon-badge">
      <MdOutlineMail />
    </div>

    <div className="round"></div>

    <span className="jj">John</span>

    <div className="icon-badge">
      <IoSettingsOutline />
    </div>
  </div>
</nav>


      <div className="icon">
        <h2>Spice</h2>
      </div>
      <div className="side-bar">
         {/* <div className="logo">
          
            <div className="circle"></div>
            <span className="mm">John Deo</span>
            <span>Manager</span>
          <div className="icons"><CiUser />
          <MdOutlineMail />
               <MdOutlineMessage />
               <CiLogin />
          </div>
         <p className="nnb">--Main</p>

       </div> */}
       <div className="logo">
  <div className="avatar" aria-hidden="true">JD</div>

  <div className="profile-meta">
    <div className="mm">John Deo</div>
    <div className="role">Manager</div>
  </div>

  <div className="icons" role="toolbar" aria-label="Profile actions">
    <button className="icon-btn" title="Profile"><CiUser /></button>
    <button className="icon-btn" title="Email"><MdOutlineMail /></button>
    <button className="icon-btn" title="Messages"><MdOutlineMessage /></button>
    <button className="icon-btn" title="Logout"><CiLogin /></button>
  </div>

  <p className="nnb">— Main</p>
</div>
         
   

      <div className="sidebar">
 

  <p><MdDashboard /> Dashboard</p>
  <p><MdOutlineMail /> Email</p>
  <p><RiReservedLine /> Booking</p>
  <p><MdKey /> Rooms</p>
  <p><IoMdContacts /> Staff</p>
  <p><FaCar /> Transportation</p>

  <h4 className="title">Layout Apps & Widget</h4>
  <p><FaDisplay /> Layout</p>
  <p><MdOutlineAppsOutage /> Apps</p>
  <p><BiSolidWidget /> Widget</p>

  <h4 className="title">Elements, Forms & Tables</h4>
  <p><MdViewQuilt /> UI Elements</p>
  <p><FaWpforms /> Forms</p>


   <h4 className="title">Extra Components</h4>
   <p><FaChartPie /> Charts</p>
  <p><IoMapSharp /> Maps</p>
  <p><TbIconsFilled /> Icons</p>
  <p><GiSpellBook /> Extra Pages</p>
  <p><GrMultiple /> Multi level Menu</p>
</div>
        
      </div>
     
        <div className="main-content">
  <div className="main-first">
    <h3 className="mh">Dashboard</h3>

    <button className="m-b">
      <span className="m-s"><MdHome /> Home</span>
      <span className="m-dash"> / Dashboard</span>
    </button>
  </div>



        <div className="main-secound">
          <div className="se-card-1">
            <div className="rou">
              <MdOutlineBroadcastOnHome />
            </div>
            <div className="ggf">
              <p>Orders</p>
              <p>450</p>

              <p>60% Increase</p>
            </div>
          </div>
          <div className="se-card-2">
            <div className="rou">
            <FaShoppingBag />
            </div>
            <div className="ggf">
              <p>New Bookings</p>
              <p>155</p>

              <p>40% Increase</p>
            </div>
          </div>
          <div className="se-card-3">
            <div className="rou">
              <FaPhoneVolume />
            </div>
            <div className="ggf">
              <p>Inquiry</p>
              <p>52</p>

              <p>80% Increase</p>
            </div>
          </div>
          <div className="se-card-4">
            <div className="rou">
             <AiFillDollarCircle />
            </div>
            <div className="ggf">
              <p>Total Earning</p>
              <p>13,921s</p>

              <p>60% Increase</p>
            </div>
          </div>
        </div>

        <div className="main-third">
            <div className="main-third">
  

  {/* 
  {/* Chart area */}
  <div className="chart-panel">
    <h4 className="chart-title">Chart Survey</h4>
    <div className="chart-wrapper">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data1} margin={{ top: 6, right: 20, left: -10, bottom: 6 }}>
          <defs>
            <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#00C853" stopOpacity={0.22}/>
              <stop offset="100%" stopColor="#00C853" stopOpacity={0}/>
            </linearGradient>
            <linearGradient id="g2" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#2196F3" stopOpacity={0.18}/>
              <stop offset="100%" stopColor="#2196F3" stopOpacity={0}/>
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" opacity={0.06}/>
          <XAxis dataKey="name" tick={{ fill: "#6b7280" }} />
          <YAxis tick={{ fill: "#6b7280" }} />
          <Tooltip />
          <Legend verticalAlign="top" align="right" height={24} />
          
          {/* area + line (green) */}
          <Area type="monotone" dataKey="value" stroke="#00C853" strokeWidth={2.6} fill="url(#g1)" activeDot={{ r: 6 }} />
          {/* optional extra line for style (comment out if not needed) */}
          <Line type="monotone" dataKey="value" stroke="#00C853" strokeWidth={2} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  </div>
</div>

        </div>


        <div className="main-fourth">
          <div className="d-1">
                 <Chart
      // Note the usage of Bar and not BarChart for the material version
      chartType="Bar"
      data={data}
      options={options}
    />
          </div>
          <div className="d-2">
            
      <ResponsiveContainer width="100%" height="85%" className={'rrr'}>
        <LineChart data={data1} margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" tick={{ fill: "#f6f5f5ff" }} />
          <YAxis tick={{ fill: "#fdf8f8ff" }} />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="value"
            stroke="#00C853"
            strokeWidth={3}
            dot={{ fill: "#00C853", r: 5 }}
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
      
          </div>
          <div className="d-3">
  <h1 className="hg">Notifications</h1>

  <div className="notify-item">
    <div className="notify-icon icc-1"><FaUser /></div>
    <div className="notify-text">
      <p className="bo"><span className="sp-name">Abhay Jani</span> added you as friend</p>
      <span className="time">Just now</span>
    </div>
  </div>

  <div className="notify-item">
    <div className="notify-icon icc-2"><MdEmail /></div>
    <div className="notify-text">
      <p className="bo"><span className="sp-name">John Doe</span> sent you a mail</p>
      <span className="time">Just now</span>
    </div>
  </div>

  <div className="notify-item">
    <div className="notify-icon icc-3"><BiSolidMessageSquareCheck /></div>
    <div className="notify-text">
      <p className="bo">Success Message</p>
      <span className="time">2 days ago</span>
    </div>
  </div>

  <div className="notify-item">
    <div className="notify-icon icc-4"><IoWarning /></div>
    <div className="notify-text">
      <p className="bo warn">Database Overloaded</p>
      <span className="time warn-txt">Warning!</span>
    </div>
  </div>
</div>
          <div className="d-4 review-box">
  <h1 className="review-title">Guest Review</h1>

  <div className="review-item">
    <div className="review-name">
      <h3>Rajesh Mishra</h3>
      <p>Awesome • Highly recommended</p>
    </div>
    <span className="stars">⭐⭐⭐⭐⭐</span>
  </div>

  <div className="review-item">
    <div className="review-name">
      <h3>Sarah Smith</h3>
      <p>Very bad service</p>
    </div>
    <span className="stars">⭐⭐</span>
  </div>

  <div className="review-item">
    <div className="review-name">
      <h3>John Simensh</h3>
      <p>Staff was good</p>
    </div>
    <span className="stars">⭐⭐⭐⭐</span>
  </div>

  <div className="review-item">
    <div className="review-name">
      <h3>Priya</h3>
      <p>Just awesome</p>
    </div>
    <span className="stars">⭐⭐⭐⭐</span>
  </div>
</div>
          {/* <div className="d-4">
            <h1 className="4-title">Guest Review</h1>
            <div className="div-4">
              <div className="names-4">
                  <h3>Rajesh Mishra</h3>
                  <p>Awesome Highly recommended</p>
              </div>
              <span>⭐⭐⭐⭐⭐</span>
              </div>

              <div className="div-4">
              <div className="names-4">
                  <h3>Sarah Smith</h3>
                  <p>Very bad service</p>
              </div>
              <span>⭐⭐</span>
              </div>

              <div className="div-4">
              <div className="names-4">
                  <h3>John simensh</h3>
                  <p>Staff was Good</p>
              </div>
              <span>⭐⭐⭐⭐</span>
              </div>

              <div className="div-4">
              <div className="names-4">
                  <h3>Priya</h3>
                  <p>Just Awesome</p>
              </div>
              <span>⭐⭐⭐⭐</span>
              </div>
          </div> */}

          
        </div>


        <div className="todo-box">
            <h2>Bookings</h2>
            <div className="table">
              <table>
                <thead >
                  <tr className="thea">
                    <th className="the">#</th>
                    <th >Name</th>
                    <th >Check In</th>
                    <th >Check Out</th>
                    <th >Phone</th>
                    <th >Room Type</th>
                    <th >Status</th>
                    <th >Action</th>
                  </tr>
                </thead>
                <tbody>
                  {user.map((item)=>(
                    <tr key={item.id}>
                      <td className="t-d">{item.id}</td>

                      <td className="t-d">{edit === item.id ?(
                        <input 
                        name="name"
                        value={form.name}
                        onChange={handleChange}/>
                      ):(
                        item.name
                      )}</td>
                      <td className="t-d">{edit === item.id ?(
                        <input
                        type="date"
                        name="checkIn"
                        value={form.checkIn}
                        onChange={handleChange}
                        />

                      ):(
                        item.checkIn
                      )}</td>
                      <td className="t-d">{edit===item.id ?(
                        <input
                        type="date"
                        name="checkout"
                        value={form.checkout}
                        onChange={handleChange}/>
                      ):(
                        item.checkout
                      )}</td>
                      <td className="t-d">{edit===item.id ?(
                        <input
                        type="number"
                        name="phNumber"
                        value={form.phNumber}
                        onChange={handleChange}/>
                      ):(
                        item.phNumber
                      )}</td>
                        <td className="t-d">
                  {edit === item.id ? (
                    <select name="roomType" 
                    value={form.roomType} 
                    onChange={handleChange} className="border rounded px-2 py-1">
                      <option>Single</option>
                      <option>Double</option>
                      <option>Delux</option>
                      <option>Suite</option>
                     
                    </select>
                  ) : (
                    item.roomType
                  )}
                </td>
                      <td className="t-d">{edit===item.id ?(
                        <input 
                        name="status"
                        value={form.status}
                        onChange={handleChange}/>
                      ):(
                        item.status || '-'
                      )}</td>

                      <td className="t-d">
                        {edit === item.id ? (
                          <div>
                          <button className='' onClick={saveEdit}>Save</button>
                          <button className='' onClick={cancelEdit}>Cancel</button>
                          <button className='' onClick={()=>{deleteBook(item.id)}}>Delete</button>
                          </div>
                        ):(
                          <div>
                          <button className='' onClick={()=> startEdit(item)}>Edit</button>
                          <button className='' onClick={()=>{deleteBook(item.id)}}>Delete</button>
                          </div>
                        )}
                      </td>
                    </tr>

                    
                  ))}
                </tbody>
              </table>
            </div>
        </div>
      </div>
    </div>


    <footer className="footer">
      <p>2025 @ Spice Hotal Template By <span>RedStar Theme</span></p>
    </footer>
    </>
  )
}




























