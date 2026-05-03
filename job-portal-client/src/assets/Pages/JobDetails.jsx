import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Swal from 'sweetalert2'
import PageHeader from '../../components/PageHeader'
import axios from 'axios';
import { FiCalendar, FiClock, FiDollarSign, FiMapPin, FiBriefcase, FiMail } from 'react-icons/fi';
import { useAuth } from '../../context/AuthProvider';

const JobDetails = () => {
    const {id} = useParams();
    const [job, setJob] = useState([])
    const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        fetch(`http://localhost:3000/all-jobs/${id}`).then(res => res.json()).then(data => setJob(data))
    }, [])

    const handleApply = async () => {
        if (!user) {
            Swal.fire({
                icon: 'info',
                title: 'Login Required',
                text: 'Please login to apply for this job.',
                showCancelButton: true,
                confirmButtonText: 'Login Now',
            }).then((result) => {
                if (result.isConfirmed) {
                    navigate('/login');
                }
            });
            return;
        }

        const { value: url } = await Swal.fire({
            input: "url",
            inputLabel: "Enter Your Resume Link",
            inputPlaceholder: "Enter the Link"
        });

        if (url) {
            try {
                const response = await fetch(`http://localhost:3000/job/${id}`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ jobId: id, resumeLink: url })
                });

                if (response.ok) {
                    Swal.fire({
                        icon: 'success',
                        title: 'Success!',
                        text: `Successfully Applied to Job Id: ${id}`,
                    });
                } else {
                    Swal.fire({
                        icon: 'error',
                        title: 'Error',
                        text: 'Failed to submit application. Please try again later.',
                    });
                }
            } catch (error) {
                console.error('Error applying for job:', error);
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'An error occurred. Please try again.',
                });
            }
        }
    }

  return (
    <div className="max-w-screen-2xl container mx-auto xl:px-24 px-4">
        <PageHeader title={"Job Details"} path={'Single Job'} />
        
        <div className="mt-10 bg-[#FAFAFA] py-10 px-4 lg:px-16 rounded shadow-sm">
            <div className="flex flex-col md:flex-row items-center gap-8 mb-10">
                <img src={job.companyLogo} alt={job.companyName} className="w-24 h-24 object-contain rounded-lg shadow-md bg-white p-2" />
                <div className="text-center md:text-left">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{job.jobTitle}</h1>
                    <p className="text-xl text-blue font-medium">{job.companyName}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {/* Main Content */}
                <div className="md:col-span-2 space-y-8">
                    <div>
                        <h3 className="text-2xl font-semibold mb-4 text-gray-800">Job Description</h3>
                        <p className="text-gray-600 leading-relaxed whitespace-pre-line text-lg">
                            {job.description}
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-semibold mb-4 text-gray-800">Required Skills</h3>
                        <div className="flex flex-wrap gap-3">
                            {job.skills?.map((skill, index) => (
                                <span key={index} className="bg-blue/10 text-blue px-4 py-2 rounded-full text-md font-medium border border-blue/20">
                                    {skill.label || skill.value || skill}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar Info */}
                <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 h-fit space-y-6">
                    <h4 className="text-xl font-bold border-b pb-3 text-gray-800">Job Summary</h4>
                    
                    <div className="space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gray-100 rounded-lg text-blue"><FiMapPin /></div>
                            <div>
                                <p className="text-sm text-gray-500">Location</p>
                                <p className="font-semibold">{job.jobLocation}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gray-100 rounded-lg text-blue"><FiDollarSign /></div>
                            <div>
                                <p className="text-sm text-gray-500">Salary ({job.salaryType})</p>
                                <p className="font-semibold text-green-600">${job.minPrice} - ${job.maxPrice}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gray-100 rounded-lg text-blue"><FiClock /></div>
                            <div>
                                <p className="text-sm text-gray-500">Employment Type</p>
                                <p className="font-semibold">{job.employmentType}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gray-100 rounded-lg text-blue"><FiCalendar /></div>
                            <div>
                                <p className="text-sm text-gray-500">Date Posted</p>
                                <p className="font-semibold">{job.postingDate}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gray-100 rounded-lg text-blue"><FiBriefcase /></div>
                            <div>
                                <p className="text-sm text-gray-500">Experience Level</p>
                                <p className="font-semibold">{job.experienceLevel}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gray-100 rounded-lg text-blue"><FiMail /></div>
                            <div>
                                <p className="text-sm text-gray-500">Contact Email</p>
                                <p className="font-semibold truncate">{job.postedBy}</p>
                            </div>
                        </div>
                    </div>

                    <button 
                        className="w-full bg-blue text-white py-3 rounded-lg font-bold hover:bg-blue-700 transition-all shadow-md active:scale-95" 
                        onClick={handleApply}
                    >
                        Apply Now
                    </button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default JobDetails
