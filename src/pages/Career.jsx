import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import { applyJob, getAllJobs } from "../services/allApi";
import { Card } from "flowbite-react";
import {
  Button,
  Modal,
  ModalBody,
  ModalFooter,
  ModalHeader,
} from "flowbite-react";
import { toast } from "react-toastify";

const Career = () => {
  const [jobData, setJobData] = useState([]);
  const [openModal, setOpenModal] = useState(false);
  const [applyData, setApplyData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    jobId: "",
    jobRole: "",
    resume: "",
  });

  useEffect(() => {
    getJobData();
  }, []);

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

  const onApplyClick = async () => {
    try {
      let headers = {
        "Content-Type": "multipart/form-data",
      };

      let reqBody = new FormData();
      for (let key in applyData) {
        reqBody.append(key, applyData[key]);
      }

      let apiresponse = await applyJob(reqBody, headers);

      if (apiresponse.status == 201) {
        toast.success("Applied");
      } else {
        toast.error(apiresponse.response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error("Something wrong while applying the job");
    }
  };
  return (
    <>
      <Header />
      <div>
        {jobData?.length > 0 ? (
          <div className="">
            {jobData?.map((eachJob) => (
              <Card href="#" className="max-w-sm bg-amber-100">
                <button
                  onClick={() => {
                    setApplyData({
                      ...applyData,
                      jobId: eachJob.jobId,
                      jobRole: eachJob.jobRole,
                    });
                    setOpenModal(true);
                  }}
                  className="bg-black text-amber-50 cursor-pointer w-25"
                >
                  Apply Now
                </button>

                <h5 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
                  job Id : {eachJob.jobId} | job Role: {eachJob.jobRole} | job
                  Description :{eachJob.jobDesc}| published Date :{" "}
                  {eachJob.publishedDate} | last Date:{eachJob.lastDate} |salary
                  : {eachJob.salary}| experience: {eachJob.experience}
                </h5>
              </Card>
            ))}
          </div>
        ) : (
          <h1>No Jobs Added</h1>
        )}

        <Modal
          className="mx-65 "
          show={openModal}
          onClose={() => setOpenModal(false)}
        >
          <ModalHeader className="bg-gray-400">Apply Job</ModalHeader>
          <ModalBody className="bg-gray-500">
            <div className="space-y-6 flex flex-col gap-2">
              <input
                onChange={(e) =>
                  setApplyData({ ...applyData, fullName: e.target.value })
                }
                className="bg-white p-2 rounded-2xl w-75"
                type="text"
                name=""
                id=""
                placeholder="fullname"
              />
              <input
                onChange={(e) =>
                  setApplyData({ ...applyData, phoneNumber: e.target.value })
                }
                className="bg-white p-2 rounded-2xl w-75"
                type="number"
                name=""
                id=""
                placeholder="phone number"
              />
              {/* <input
              onChange={(e)=>setApplyData({...applyData,fullName:e.target.value})}

                className="bg-white p-2 rounded-2xl w-75"
                type="text"
                name=""
                id=""
                placeholder="phone number"
              /> */}
              <input
                onChange={(e) =>
                  setApplyData({ ...applyData, email: e.target.value })
                }
                className="bg-white p-2 rounded-2xl w-75"
                type="email"
                name=""
                id=""
                placeholder="email"
              />
            </div>
            <div>
              <label htmlFor="resume"></label>
              <input
                onChange={(e) =>
                  setApplyData({ ...applyData, resume: e.target.files[0] })
                }
                className="text-white"
                type="file"
                name=""
                id="resume"
              />
            </div>
          </ModalBody>
          <ModalFooter className="bg-gray-700 flex gap-3 ">
            <Button onClick={() => setOpenModal(false)} className="bg-blue-500 rounded-2xl text-black p-2 ms-10">
              Close
            </Button>
            <Button
              className="bg-green-600 rounded-2xl text-black p-2 ms-10"
              color="alternative"
              onClick={onApplyClick}
            >
              Apply
            </Button>
          </ModalFooter>
        </Modal>
      </div>
    </>
  );
};

export default Career;
