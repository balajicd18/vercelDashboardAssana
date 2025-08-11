import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Spinner from '../components/Spinner';

const PatientInfo = () => {

  const navigate = useNavigate();

  const { state } = useLocation();
  const [patientData, setPatientData] = useState(null);


  useEffect(() => {
    const fetchPatientInfo = async () => {
      try {
        const response = await axios.get("https://assana-test.vercel.app/v1/nurse/get-all-patients", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`, // if required
          },
        });

        const allPatients = response.data.result;

        // Find the specific patient by ID passed from Dashboard
        const targetPatient = allPatients.find(
          (patient) => patient.patient_id === state.patient_id
        );

        setPatientData(targetPatient);
      } catch (error) {
        console.error("Error fetching patient data", error);
      }
    };

    if (state?.patient_id) {
      fetchPatientInfo();
    }
  }, [state]);

  if (!patientData) return <div><Spinner /> </div>;

  return (
    <div className=' h-screen'>
        <div className='bg-[] self-start w-[95%] m-auto mt-6 '>
            <h1 onClick={()=>navigate(-1)} className="text-[#ed7d7d] text-lg font-semibold hover:text-[#ed7d7dc9]  w-full items-start mb-4 cursor-pointer">Back</h1>
        </div>
        <div className='bg-[#ffffff] h-170 w-[95%] m-auto rounded-lg flex flex-col justify-center'>
            <h1 className='font-bold text-2xl mb-12 px-30 mt-24 text-[#464646cc]'>Patient Information</h1>
           <div className=''>
          <div className='grid grid-cols-3 grid-rows-4 px-30  gap-10 bg-[]'>
            <div className='bg-[]'>
                <h1 className='font-bold text-lg text-[#464646cc]'>First Name</h1>
                <p className='text-lg bg-[#80808012] w-[80%] rounded-lg px-4 min-h-10 py-3 mt-6'>{patientData.first_name}</p>
            </div>
            <div className='bg-[#]'>
                <h1 className='font-bold text-lg text-[#464646cc]'>Last Name</h1>
                <p className='text-lg bg-[#80808012] w-[80%] rounded-lg px-4 min-h-10 py-3 mt-6'>{patientData.last_name}</p>
            </div>
            <div className='bg-[]'>
                <h1 className='font-bold text-lg text-[#464646cc]'>Gender</h1>
                <p className='text-lg bg-[#80808012] w-[80%] rounded-lg px-4 min-h-10 py-3 mt-6'>{patientData.gender}</p>
            </div>
            <div className='bg-[]'>
                <h1 className='font-bold text-lg text-[#464646cc]'>Date of Birth </h1>
                <p className='text-lg bg-[#80808012] w-[80%] rounded-lg px-4 min-h-10 py-3 mt-6'>{patientData.date_of_birth}</p>
            </div>
            <div className='bg-[]'>
                <h1 className='font-bold text-lg text-[#464646cc]'>email</h1>
                <p className='text-lg bg-[#80808012] w-[80%] rounded-lg px-4 min-h-10 py-3 mt-6'>{patientData.email}</p>
            </div>
            <div className='bg-[]'>
                <h1 className='font-bold text-lg text-[#464646cc]'>Phone Number</h1>
                <p className='text-lg bg-[#80808012] w-[80%] rounded-lg px-4 min-h-10 py-3 mt-6'>{patientData.phone_number}</p>
            </div>
            <div className='bg-[]'>
                <h1 className='font-bold text-lg text-[#464646cc]'>Address</h1>
                <p className='text-lg bg-[#80808012] w-[80%] rounded-lg px-4 min-h-10 py-3 mt-6'>{patientData.address}</p>
            </div>
          </div>
          </div> 
        </div>
    </div>
  )
}

export default PatientInfo