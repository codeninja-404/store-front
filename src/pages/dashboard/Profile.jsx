import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  useAdminLogoutMutation,
  useChangePasswordMutation,
  useGetUserDataQuery,
  useUpdateProfileMutation,
} from "@/services/api/auth/authApiSlice";
import { storeLogout } from "@/services/feature/authSlice";
import PageTitle from "@/shared/PageTitle";
import { Eye, EyeOff } from "lucide-react";
import { useEffect, useState } from "react";
import { Helmet } from "react-helmet-async";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

function Profile() {
  const { data: getUserData, refetch } = useGetUserDataQuery();
  const [adminLogout, { isLoading: isLoggingOut }] = useAdminLogoutMutation();
  const [updateUser, { isLoading: isProfileUpdating }] =
    useUpdateProfileMutation();
  const [changePassword, { isLoading: isChangePasswordLoading }] =
    useChangePasswordMutation();
  const dispatch = useDispatch();
  const [isDialogUpdateProfileOpen, setIsDialogUpdateProfileOpen] =
    useState(false); // Track modal state
  const [isDialogPasswordOpen, setIsDialogPasswordOpen] = useState(false); // Track modal state
  const [oldPassword, setOldPassword] = useState(false);
  const [newPassword, setNewPassword] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState(false);
  const navigate = useNavigate();
  const [imagePreview, setImagePreview] = useState(getUserData?.image || "");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const {
    register: changeRegister,
    handleSubmit: changeHandleSubmit,
    reset: changeReset,
    formState: { errors: changeErrors },
  } = useForm();

  useEffect(() => {
    if (getUserData) {
      reset({
        name: getUserData.name,
        email: getUserData.email,
        phone: getUserData.phone,
        image: getUserData.image,
      });
    }
  }, [getUserData, reset]);

  // const handleLogout = async () => {
  //   try {
  //     const { success } = await adminLogout().unwrap();

  //     if (success === "Successfully logged out of application") {
  //       dispatch(storeLogout());
  //       toast.success("Logout Successful");
  //     }
  //   } catch (error) {
  //     console.error(error);
  //     toast.error("Logout Failed");
  //   }
  // };

  // Handle logout click
  const handleLogout = async () => {
    try {
      await adminLogout(); // Call logout mutation
      // After logout, navigate to the login page
      dispatch(storeLogout());
      navigate("/");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const handleUpdateProfile = async (data) => {
    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("image", data.image[0]);

      const response = await updateUser(formData).unwrap();

      if (response) {
        toast.success("Profile updated successfully");
        refetch();
        setIsDialogUpdateProfileOpen(false); // Close the modal after success
      } else {
        toast.error(response?.message || "Failed to update profile");
      }
    } catch (error) {
      toast.error("Failed to update profile");
    }
  };

  const handleChangePassword = async (data) => {
    try {
      const old_password = data.old_password;
      const new_password = data.new_password;
      const confirm_password = data.password_confirmation;
      if (new_password.length < 6) {
        toast.error("Password must be at least 6 characters");
        return;
      }
      if (new_password !== confirm_password) {
        toast.error(
          `New password (${new_password}) Confirm password (${confirm_password}) not same!`
        );
        return;
      }
      const formData = new FormData();
      formData.append("old_password", old_password);
      formData.append("new_password", new_password);
      formData.append("password_confirmation", confirm_password);

      const response = await changePassword(formData).unwrap();

      if (response) {
        toast.success("Password updated successfully");

        changeReset();
        setIsDialogPasswordOpen(false);
      } else {
        toast.error(response?.message || "Failed to update password");
      }
    } catch (error) {
      toast.error("Failed to update password");
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result); // Set the image preview to the selected image
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div>
      <Helmet>
        <title>Storage Room - Profile</title>
      </Helmet>
      <div className="mt-10 lg:mt-0">
        <div className="flex justify-between items-center gap-4">
          <PageTitle title="Your Profile" />
          {/* <div className="flex justify-center items-center gap-3">
            <Dialog
              open={isDialogUpdateProfileOpen}
              onOpenChange={setIsDialogUpdateProfileOpen}
            >
              <DialogTrigger asChild>
                <Button>Update Profile</Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-md">
                <DialogHeader>
                  <DialogTitle>Update Your Profile</DialogTitle>
                </DialogHeader>
                <form
                  onSubmit={handleSubmit(handleUpdateProfile)}
                  className="space-y-4"
                >
                  <div className="grid gap-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      type="text"
                      id="name"
                      {...register("name", {
                        required: "Name is required",
                      })}
                    />
                    {errors.name && (
                      <span className="text-red-500 text-xs">
                        {errors.name.message}
                      </span>
                    )}
                  </div>

                  <div className="grid gap-2">
                    <Label htmlFor="image">Profile Image</Label>
                    <Input
                      type="file"
                      id="image"
                      {...register("image", {
                        required: "Profile image is required",
                        validate: {
                          size: (files) =>
                            files[0]?.size < 5000000 ||
                            "File size should be less than 5MB",
                          type: (files) =>
                            ["image/jpeg", "image/png", "image/gif"].includes(
                              files[0]?.type
                            ) || "Invalid file format",
                        },
                      })}
                    />
                    {errors.image && (
                      <span className="text-red-500 text-xs">
                        {errors.image.message}
                      </span>
                    )}
                  </div>

                  <Button type="submit" className="w-full">
                    Save Changes
                  </Button>
                </form>
              </DialogContent>
            </Dialog>

            <div onClick={() => handleLogout()}>
              <Button className="w-full">Logout</Button>
            </div>
          </div> */}
        </div>

        <div className="max-w-2xl mx-auto mt-8">
          <div className="flex flex-col justify-center p-6 shadow-md rounded-xl sm:px-12 ">
            <div>
              <img
                src={getUserData?.image}
                alt="User Avatar"
                className="w-32 h-32 mx-auto rounded-full  aspect-square"
              />
              <div className="space-y-4 text-center divide-y ">
                <div className="my-2 space-y-1">
                  <h2 className="text-xl font-semibold sm:text-2xl">
                    {getUserData?.name}
                  </h2>
                  <p className="px-5 text-xs sm:text-base  break-words">
                    {getUserData?.email}
                  </p>
                  <p className="px-5 text-gray-700 text-xs sm:text-base  break-words pb-4">
                    {getUserData?.phone}
                  </p>
                </div>
              </div>
            </div>
            <div className="flex justify-center items-center gap-5 flex-wrap">
              <div>
                <Dialog
                  open={isDialogUpdateProfileOpen}
                  onOpenChange={setIsDialogUpdateProfileOpen}
                >
                  <DialogTrigger asChild>
                    <Button>Update Profile</Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Update Your Profile</DialogTitle>
                    </DialogHeader>
                    <form
                      onSubmit={handleSubmit(handleUpdateProfile)}
                      className="space-y-4"
                    >
                      <div className="grid gap-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                          type="text"
                          id="name"
                          {...register("name", {
                            required: "Name is required",
                          })}
                        />
                        {errors.name && (
                          <span className="text-red-500 text-xs">
                            {errors.name.message}
                          </span>
                        )}
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="image">Profile Image</Label>

                        {/* Show current image */}
                        {imagePreview && (
                          <img
                            src={imagePreview}
                            alt="Current profile"
                            className="w-24 h-24 rounded-full object-cover mb-2"
                          />
                        )}
                        <Input
                          type="file"
                          id="image"
                          {...register("image", {
                            required: "Profile image is required",
                            validate: {
                              size: (files) =>
                                files[0]?.size < 5000000 ||
                                "File size should be less than 5MB",
                              type: (files) =>
                                [
                                  "image/jpeg",
                                  "image/png",
                                  "image/gif",
                                ].includes(files[0]?.type) ||
                                "Invalid file format",
                            },
                          })}
                          onChange={handleImageChange}
                        />
                        {errors.image && (
                          <span className="text-red-500 text-xs">
                            {errors.image.message}
                          </span>
                        )}
                      </div>

                      <Button
                        type="submit"
                        className="w-full"
                        disabled={isProfileUpdating}
                      >
                        {isProfileUpdating
                          ? "Saving Changes..."
                          : "Save Changes"}
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>

              <div>
                <Dialog
                  open={isDialogPasswordOpen}
                  onOpenChange={setIsDialogPasswordOpen}
                >
                  <DialogTrigger asChild>
                    <Button>Change password</Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-md">
                    <DialogHeader>
                      <DialogTitle>Change your password</DialogTitle>
                    </DialogHeader>
                    <form
                      onSubmit={changeHandleSubmit(handleChangePassword)}
                      className="space-y-4"
                    >
                      <div className="grid gap-2">
                        <Label htmlFor="old_password">Old password</Label>
                        <div className="relative">
                          <Input
                            type={oldPassword ? "text" : "password"}
                            id="old_password"
                            {...changeRegister("old_password", {
                              required: "Old password is required",
                            })}
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              setOldPassword(!oldPassword);
                            }}
                            className="absolute top-1/2 -translate-y-1/2 right-3"
                          >
                            {oldPassword ? <EyeOff /> : <Eye />}
                          </button>
                        </div>

                        {changeErrors.old_password && (
                          <span className="text-red-500 text-xs">
                            {changeErrors.old_password.message}
                          </span>
                        )}
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="new_password">New password</Label>
                        <div className="relative">
                          <Input
                            type={newPassword ? "text" : "password"}
                            id="new_password"
                            {...changeRegister("new_password", {
                              required: "New password is required",
                            })}
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              setNewPassword(!newPassword);
                            }}
                            className="absolute top-1/2 -translate-y-1/2 right-3"
                          >
                            {newPassword ? <EyeOff /> : <Eye />}
                          </button>
                        </div>

                        {changeErrors.new_password && (
                          <span className="text-red-500 text-xs">
                            {changeErrors.new_password.message}
                          </span>
                        )}
                      </div>

                      <div className="grid gap-2">
                        <Label htmlFor="confirm_password">
                          Confirm password
                        </Label>
                        <div className="relative">
                          <Input
                            type={confirmPassword ? "text" : "password"}
                            id="confirm_password"
                            {...changeRegister("password_confirmation", {
                              required: "Confirm password is required",
                            })}
                          />
                          <button
                            type="button"
                            onClick={(e) => {
                              e.preventDefault();
                              setConfirmPassword(!confirmPassword);
                            }}
                            className="absolute top-1/2 -translate-y-1/2 right-3"
                          >
                            {confirmPassword ? <EyeOff /> : <Eye />}
                          </button>
                        </div>
                        {changeErrors.password_confirmation && (
                          <span className="text-red-500 text-xs">
                            {changeErrors.password_confirmation.message}
                          </span>
                        )}
                      </div>

                      <Button
                        type="submit"
                        className="w-full"
                        disabled={isChangePasswordLoading}
                      >
                        {isChangePasswordLoading
                          ? "Saving Changes"
                          : "Save Changes"}
                      </Button>
                    </form>
                  </DialogContent>
                </Dialog>
              </div>

              {/* <div onClick={() => handleLogout()}>
                
                <Button className="w-full">Logout</Button>
              </div> */}
              <Button onClick={handleLogout} disabled={isLoggingOut}>
                {isLoggingOut ? "Logging out..." : "Logout"}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
