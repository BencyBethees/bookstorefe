import React, { useContext, useEffect, useState } from "react";
import AdminHeader from "../components/AdminHeader";
import AdminSidebar from "../components/AdminSidebar";
import { Card } from "flowbite-react";
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import { toast } from "react-toastify";
import { addJob, deleteJob, getAllApplications, getAllJobs } from "../../services/allApi";
import { authContext } from "../../context/authContext";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableRow,
} from "flowbite-react";
import { baseURL } from "../../services/baseURL";


const AdminCareers = () => {
  const { token } = useContext(authContext);
  const [data, setData] = useState([]);
  const [showJobs, setShowJobs] = useState(true);
  const [showApplications, setShowApplications] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [jobData, setJobData] = useState([]);

  useEffect(() => {
    getJobData();
    onGetAllApplication();
  }, []);
  
  const [jobInputData, setInputData] = useState({
    jobId: "",
    jobRole: "",
    jobDesc: "",
    publishedDate: "",
    lastDate: "",
    salary: "",
    experience: "",
  });

  const onAddJobClick = async () => {
    try {
      // let token = localStorage.getItem("token");

      let header = {
        Authorization: `Bearer ${token}`,
      };

      let apiresponse = await addJob(jobInputData, header);

      if (apiresponse.status == 201) {
        toast.success("successfully added");
        getJobData();
      } else {
        toast.error(apiresponse.response.data.message);
      }
      setOpenModal(false);
    } catch (error) {
      console.log(error);
      toast.error("something went wrong while adding job");
    }
  };

  const getJobData = async () => {
    try {
      let apiresponse = await getAllJobs();
      console.log(apiresponse);

      if (apiresponse.status == 200) {
        setJobData(apiresponse.data);
      } else {
        toast.error(apiresponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("something went wrong while getting the job data");
    }
  };

  const onDeleteClick = async (id) => {
    try {
      // let token = localStorage.getItem("token");
      let header = {
        Authorization: `Bearer ${token}`,
      };
      let apiresponse = await deleteJob(id, header);

      if (apiresponse.status == 200) {
        toast.success("successfully deleted");
        getJobData();
      } else {
        toast.error(apiresponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("something went wrong while deleting job");
    }
  };

  const onGetAllApplication = async () => {
    try {
      let header = {
        Authorization: `Bearer ${token}`,
      };

      let apiresponse = await getAllApplications(header);

      if (apiresponse.status == 200) {
        setData(apiresponse.data);
      } else {
        toast.error(apiresponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("something wrong while getting application data");
    }
  };
  return (
    <>
      <AdminHeader />
      <div className="grid grid-cols-[3fr_9fr]">
        <AdminSidebar />
        <div>
          <h1 className="text-center">Admin Careers</h1>

          <div className="text-center mt-10">
            <button
              onClick={() => {
                setShowJobs(true);
                setShowApplications(false);
              }}
              className="bg-gray-600 border rounded p-1 text-white cursor-pointer"
            >
              View Jobs
            </button>

            <button
              onClick={() => {
                setShowJobs(false);
                setShowApplications(true);
              }}
              className="bg-gray-600 border rounded p-1 text-white cursor-pointer ms-2"
            >
              View Applications
            </button>
          </div>
          {/* card */}
          <div>
            {showJobs && (
              <div>
                <h1 className="text-center mt-7 text-2xl">All Jobs</h1>
                <button
                  onClick={() => setOpenModal(true)}
                  className="bg-green-500 border rounded p-1 text-white cursor-pointer ms-2"
                >
                  Add New Jobs
                </button>

                {jobData?.length > 0 ? (
                  <div className="">
                    {jobData?.map((eachJob) => (
                      <Card href="#" className="max-w-sm bg-amber-100">
                        <button
                          onClick={() => onDeleteClick(eachJob._id)}
                          className="bg-black text-amber-50 cursor-pointer w-25"
                        >
                          delete
                        </button>
                        <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                          job Id : {eachJob.jobId} | job Role: {eachJob.jobRole}{" "}
                          | job Description :{eachJob.jobDesc}| published Date :{" "}
                          {eachJob.publishedDate} | last Date:{eachJob.lastDate}{" "}
                          |salary : {eachJob.salary}| experience:{" "}
                          {eachJob.experience}
                        </h5>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <h1>No Jobs Added</h1>
                )}
              </div>
            )}
            {showApplications && (
              <div>
                {setData?.length > 0 ? (
                  <div className="overflow-x-auto mt-10">
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableHeadCell>JobID</TableHeadCell>
                          <TableHeadCell>JobTitle</TableHeadCell>
                          <TableHeadCell>FullName</TableHeadCell>
                          <TableHeadCell>Email</TableHeadCell>
                          <TableHeadCell>PhoneNumber</TableHeadCell>
                          <TableHeadCell>Resume</TableHeadCell>
                        </TableRow>
                      </TableHead>
                      <TableBody className="divide-y">
                        {data?.map((eachData) => (
                          <TableRow className="bg-white dark:border-gray-700 dark:bg-gray-800">
                            <TableCell className="whitespace-nowrap font-medium text-gray-900 dark:text-white">
                              {eachData.jobId}
                            </TableCell>
                            <TableCell>{eachData.jobTitle}</TableCell>
                            <TableCell>{eachData.fullName}</TableCell>
                            <TableCell>{eachData.email}</TableCell>
                            <TableCell>{eachData.phoneNumber}</TableCell>

                            <TableCell>
                              <a
                                href={`${baseURL}/uploads/${eachData}`}
                                className="font-medium text-primary-600 hover:underline dark:text-primary-500"
                              >
                                Download Resume
                              </a>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                ) : (
                  <h1>No Appilcations Found</h1>
                )}
              </div>
            )}
          </div>
        </div>
        <Modal
          className="mx-90"
          show={openModal}
          onClose={() => setOpenModal(false)}
        >
          <ModalHeader className="bg-gray-400">Add New Job</ModalHeader>
          <ModalBody className="bg-gray-600">
            <div className="space-y-6 flex justify-between">
              <div className="">
                <input
                  onChange={(e) =>
                    setInputData({ ...jobInputData, jobId: e.target.value })
                  }
                  type="text"
                  className="text-black bg-white w-75 rounded-3xl"
                  name=""
                  id=""
                  placeholder="jobid"
                />
                <input
                  onChange={(e) =>
                    setInputData({ ...jobInputData, jobRole: e.target.value })
                  }
                  type="text"
                  className="text-black bg-white w-75 rounded-3xl"
                  name=""
                  id=""
                  placeholder="jobrole"
                />
                <input
                  onChange={(e) =>
                    setInputData({ ...jobInputData, jobDesc: e.target.value })
                  }
                  type="text"
                  className="bg-white text-black w-75 rounded-3xl"
                  name=""
                  id=""
                  placeholder="jobdescription"
                />
              </div>
              <div className="">
                <input
                  onChange={(e) =>
                    setInputData({
                      ...jobInputData,
                      publishedDate: e.target.value,
                    })
                  }
                  type="text"
                  className="bg-white text-black w-75 rounded-3xl"
                  name=""
                  id=""
                  placeholder="published data"
                />
                <input
                  onChange={(e) =>
                    setInputData({ ...jobInputData, lastDate: e.target.value })
                  }
                  type="text"
                  className="bg-white text-black w-75 rounded-3xl"
                  name=""
                  id=""
                  placeholder="last date"
                />
                <input
                  onChange={(e) =>
                    setInputData({ ...jobInputData, salary: e.target.value })
                  }
                  type="text"
                  className="bg-white text-black w-75 rounded-3xl"
                  name=""
                  id=""
                  placeholder="salary"
                />
                <input
                  onChange={(e) =>
                    setInputData({
                      ...jobInputData,
                      experience: e.target.value,
                    })
                  }
                  type="text"
                  className="bg-white text-black w-75 rounded-3xl"
                  name=""
                  id=""
                  placeholder="experience required"
                />
              </div>
            </div>
          </ModalBody>
          <ModalFooter className="bg-gray-500">
            <Button
              className="bg-black me-10 p-2 rounded-xl"
              onClick={() => setOpenModal(false)}
            >
              Close
            </Button>
            <Button
              className="bg-green-600 me-10 p-2 rounded-xl"
              color="alternative"
              onClick={onAddJobClick}
            >
              Add Job
            </Button>
          </ModalFooter>
        </Modal>
      </div>
    </>
  );
};

export default AdminCareers;
