import React, { useContext, useEffect, useState } from "react";
import {
  Checkbox,
  Label,
  Modal,
  ModalBody,
  ModalHeader,
  TextInput,
} from "flowbite-react";
import { Button } from "react-bootstrap";
import { toast } from "react-toastify";
import { updateProfile } from "../services/allApi";
import { authContext } from "../context/authContext";

const EditProfile = ({ userDetails }) => {

    const { token } = useContext(authContext);
  
  const [openModal, setOpenModal] = useState(false);
  const [preview, setPreview] = useState(
    "https://colorlib.com/wp/wp-content/uploads/sites/2/jquery-file-upload-scripts.png"
  );
  const [editData, setEditData] = useState({
    userName: "",
    password: "",
    confirmPassword: "",
    bio: "",
    proPic: "",
  });

  useEffect(() => {
    setEditData(userDetails);
  },[userDetails]);

  const onImageChange = (e) => {
    // e.target.fiels is an array and in its 0 th index we can access the file
    console.log(e.target.files[0]);

    //in this method js will store the files in amstorage mechanism and returns the path to that file
    let url = URL.createObjectURL(e.target.files[0]);

    setEditData({ ...editData, proPic: e.target.files[0] });
    console.log(url);
    setPreview(url);
  };

  const editClick = async () => {
    try {
      if (
        editData.userName == "" ||
        editData.bio == "" ||
        editData.password == "" ||
        editData.proPic == "" ||
        editData.confirmPassword == ""
      ) {
        toast.error("please fill the form");
      } else {
        if (editData.confirmPassword == editData.password) {
          //prodeed with Api call


          // let token = localStorage.getItem("token");

          let header = {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          };

          let reqBody = new FormData();

          for (let key in editData) {
            reqBody.append(key, editData[key]);
          }

          let apiresponse = await updateProfile(editData._id,reqBody,header)

          if(apiresponse.status==200){
            toast.success(apiresponse.data.message)
          }else{
            toast.error(apiresponse.response.data.message)
          }
        } else {
          toast.error("password and confirm password should be same");
        }
      }
    } catch (error) {
      console.log(error);
      toast.error("something went wrong while updating");
    }
  };
  return (
    <div>
      <Button
        onClick={() => setOpenModal(true)}
        variant="outlined"
        sx={{
          borderColor: "blue",
          color: "blue",
          "&:hover": {
            backgroundColor: "blue",
            color: "white",
          },
        }}
      >
        Edit
      </Button>
      <Modal className="mx-96" show={openModal} popup>
        <ModalHeader />
        <ModalBody className="bg-amber-100">
          

            <div>
              <label htmlFor="imp">
                <input
                  onChange={(e) => onImageChange(e)}
                  type="file"
                  name=""
                  id="imp"
                />

                <img className="w-50" src={preview} alt="" />
              </label>
            </div>
            

           
            <div>
              <div>
                <input
                  type="text"
                  name=""
                  id=""
                  placeholder="userName"
                  onChange={(e) =>
                    setEditData({ ...editData, userName:e.target.value })
                  }
                  value={editData.userName}
                />
              </div>
             
              <input id="password" type="password"   onChange={(e) =>
                    setEditData({ ...editData,password:e.target.value })
                  }
                  value={editData.password}/>
                  <input id="password" type="password"  placeholder="confirmPassword"  onChange={(e) =>
                    setEditData({ ...editData,confirmPassword:e.target.value })
                  }
               />
              <div>
                <label className="mt-2" htmlFor="">
                  Bio
                </label>{" "}
                <br />
                <textarea name="Bio" id="" placeholder="" onChange={(e) =>
                    setEditData({ ...editData,bio:e.target.value })
                  }></textarea>
              </div>
            </div>
            <div className="flex justify-between">
              <div className="flex items-center gap-2">
                {/* <Checkbox id="remember" /> */}
                {/* <Label htmlFor="remember">Remember me</Label> */}
              </div>
              {/* <a
                    href="#"
                    className="text-sm text-primary-700 hover:underline dark:text-primary-500"
                  >
                    Lost Password?
                  </a> */}
            </div>
            <div className="w-full">
                  <Button onClick={editClick}>edit</Button>
                </div>
            {/* <div className="flex justify-between text-sm font-medium text-gray-500 dark:text-gray-300">
                  Not registered?&nbsp;
                  <a
                    href="#"
                    className="text-primary-700 hover:underline dark:text-primary-500"
                  >
                    Create account
                  </a>
                </div> */}
        
        </ModalBody>
      </Modal>
    </div>
  );
};

export default EditProfile;
