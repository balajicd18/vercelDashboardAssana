import React, { useEffect, useState } from "react";
import { Link, Links,useLocation, useNavigate , } from "react-router-dom";
import axios from "axios";
import Spinner from "../components/Spinner";


const Action = () => {
 const { state } = useLocation();
  const [patientData, setPatientData] = useState()
  const [summary, setSummary] = useState();
  const [source, setSource] = useState();
  const [audioCollect, setAudioCollect] = useState();
  const [getAudio, setGetAudio] = useState();




  const navigate = useNavigate ();
console.log("Booking ID from state:", state?.booking_id);
console.log("audioCollect",audioCollect);



useEffect(() => {
  if (state?.booking_id) {
    axios.get(`https://assana-test.vercel.app/v1/nurse/get-booking/${state.booking_id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("token")}`,
      },
    })
    .then((res) => {setPatientData(JSON.parse(res.data.result.call_data.summary)); setSummary(res.data.result.call_data.short_summary);setSource(res.data.result.booking.source);setAudioCollect(res.data.result.call_data.connection_id)})
    .catch((err) => console.error("Error fetching booking:", err));
  }
}, [state?.booking_id]);


useEffect(() => {
  if (audioCollect) {
    axios.post(
      "https://assana-test.vercel.app/v1/nurse/get-call-record",
      {
        connection_id: audioCollect, // Request body
      },
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`, // Auth header
        },
      }
    )
    .then((res) => setGetAudio(res))
    .catch((err) => console.error("Error fetching audio:", err));
  }
}, [audioCollect]); // ✅ dependency should be audioCollect

console.log("getAudio", getAudio);


  if (!patientData) return <div><Spinner /> </div>;

  return (
    <div className="w-[95%] m-auto">
   <span onClick={()=>navigate(-1)} className="text-[#ed7d7d] text-lg font-semibold hover:text-[#ed7d7dc9] cursor-pointer">Back</span>
      <div className="bg-[#ffffff] w-[10%] px-20 py-4 flex justify-center items-center rounded-t-lg mb-0.5 mt-2">
        <span className="bg-[#ed7d7d] px-6.5 py-1 rounded-4xl text-lg text-white font-semibold">{source==="VOICECALL"?"Voice":"Whatsapp"}</span>
      </div>
    <div className="bg-[#ffffff] p-4 py-6 rounded-lg">
    <div className="grid grid-cols-2 mt-4 rounded-2xl">
       <div className="p-6">
          <h1 className="text-lg font-bold">TRANSCRIPT</h1>

          <div className="overflow-y-auto h-150 p-6 rounded-lg mt-2 bg-[#f9fafb]">


            {Array.isArray(patientData) && patientData.map((data, index) => (
                <div key={index} className="mb-4">
                  {data.role === "MESSAGE_ROLE_AGENT" && (
                    <p className="text-lg text-black">Bot: {data.text}</p>
                  )}
                  {data.role === "MESSAGE_ROLE_USER" && (
                    <p className="text-lg text-[#6499e0]">User: {data.text}</p>
                  )}
                </div>
              ))}
            
              {/* {patientData?.map((data, index) => (
              <div key={index}>
                <p className="text-lg">Bot: {data.text}</p>
                <p className="text-lg text-[#6499e0] mt-2">User: {data.timespan.start}</p>
              </div>
            ))} */}
          </div>
       </div>
       <div className="p-6">
          <h1 className="text-lg font-bold">SUMMARY</h1>
            <div className="bg-[#f9fafb] overflow-y-auto p-6 rounded-lg mt-2">
              <p className="text-lg">{summary}</p>
            </div>
           {/* <h1 className="text-lg font-bold mt-4">IMAGES</h1> 
           <div className="flex gap-x-4 mt-3">
              {actionImage.map((item,index)=>(
                <div key={index} className="bg-[#f9fafb] h-30 w-30 rounded-lg "> 
                    <img src={item.img} alt="acne" className="h-30 w-30 rounded-lg" />
                </div>
              ))}
           </div> */}
           {/* <Link to="/actionPatient" ><button className="bg-[#2563eb] px-3 py-2 rounded-lg mt-12 text-white">View Patient</button></Link> */}

          <div className=" flex justify-end h-140 items-end">
           <Link
              to="/actionPatient"
              state={{ patient_id: state?.patient_id }} // Pass patient_id through state
            >
              <button className="bg-[#ed7d7d] px-3 py-3 rounded-lg mt-12 text-white">
                View Patient
              </button>
            </Link>
            </div>
       </div>

    </div>
    </div>
    </div>
  );
};

export default Action;
